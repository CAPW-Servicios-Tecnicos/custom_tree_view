# -*- coding: utf-8 -*-
import odoo.http as http
from odoo.http import request, Response


class ColumnWidthController(http.Controller):

	@http.route('/column_widths/get', type='json', auth='user')
	def get_widths(self, **kwargs):
		model = kwargs.get("model")
		
		if not model:
			return {}

		prefs = request.env.user.column_width_prefs or {}
		return prefs.get(model, {})



	@http.route('/column_widths/set', type='json', auth='user')
	def set_widths(self, model, widths):
		try:
			# clean keys and values to ensure JSON serializable
			cleaned = {
				int(k): int(v)
				for k, v in widths.items()
				if isinstance(v, (int, float)) and str(k).isdigit()
			}
			prefs = request.env.user.column_width_prefs or {}
			prefs[model] = cleaned
			request.env.user.column_width_prefs = prefs
			return {"status": "ok"}

		except Exception as e:
			return {"status": "error", "message": str(e)}

