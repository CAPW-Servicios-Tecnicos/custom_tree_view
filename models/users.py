# -*- coding: utf-8 -*-

from odoo import api, fields, models, _, SUPERUSER_ID


class ResUsers(models.Model):
    _inherit = 'res.users'

    column_width_prefs = fields.Json("ListView Column Widths", default=dict)
