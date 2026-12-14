"use server";
"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
exports.__esModule = true;
exports.deleteProject = exports.getProjects = exports.updateProject = exports.createProject = void 0;
var clientV2_1 = require("@/lib/api/clientV2");
function insureOrgId(orgId) {
    if (!orgId) {
        return {
            success: false,
            status: 400,
            error: "Organaization Id is mising"
        };
    }
}
function createProject(orgId, formData) {
    var _a, _b, _c, _d, _e, _f;
    return __awaiter(this, void 0, Promise, function () {
        var invalidOrg, rawClientId, clientId, subTotal, profitPercentage, totalAmount, payload;
        return __generator(this, function (_g) {
            invalidOrg = insureOrgId(orgId);
            if (invalidOrg)
                return [2 /*return*/, invalidOrg];
            rawClientId = formData.client_id;
            clientId = Number(rawClientId);
            if (!rawClientId || Number.isNaN(clientId) || clientId < 1) {
                return [2 /*return*/, {
                        success: false,
                        status: 400,
                        error: "Please select a valid client."
                    }];
            }
            subTotal = Number((_b = (_a = formData.sub_total) !== null && _a !== void 0 ? _a : formData.subTotal) !== null && _b !== void 0 ? _b : 0);
            profitPercentage = Number((_d = (_c = formData.profit_percentage) !== null && _c !== void 0 ? _c : formData.profitPercentage) !== null && _d !== void 0 ? _d : 0);
            totalAmount = Number((_f = (_e = formData.total_amount) !== null && _e !== void 0 ? _e : formData.totalAmount) !== null && _f !== void 0 ? _f : 0);
            payload = {
                client_id: clientId,
                title: formData.title,
                description: formData.description,
                start_date: formData.start_date || undefined,
                end_date: formData.end_date || undefined,
                duration: formData.duration || undefined,
                sub_total: Number.isNaN(subTotal) ? 0 : subTotal,
                profit_percentage: Number.isNaN(profitPercentage) ? 0 : profitPercentage,
                total_amount: Number.isNaN(totalAmount) ? 0 : totalAmount,
                discount: formData.discount !== undefined ? Number(formData.discount) : undefined,
                tax: formData.tax !== undefined ? Number(formData.tax) : undefined,
                payment_terms: formData.payment_terms || undefined
            };
            if (formData.issue_date) {
                payload.issue_date = formData.issue_date;
            }
            if (formData.valid_until) {
                payload.valid_until = formData.valid_until;
            }
            return [2 /*return*/, clientV2_1.http("/projects", {
                    method: "POST",
                    headers: {
                        "X-Organization-ID": orgId
                    },
                    body: payload
                })];
        });
    });
}
exports.createProject = createProject;
function updateProject(orgId, projectId, formData) {
    return __awaiter(this, void 0, Promise, function () {
        var invalideOrgId;
        return __generator(this, function (_a) {
            invalideOrgId = insureOrgId(orgId);
            if (invalideOrgId)
                return [2 /*return*/, invalideOrgId];
            return [2 /*return*/, clientV2_1.http("/projects/" + projectId, {
                    method: "PATCH",
                    headers: {
                        "X-Organization-ID": orgId
                    },
                    body: formData
                })];
        });
    });
}
exports.updateProject = updateProject;
function getProjects(orgId) {
    return __awaiter(this, void 0, Promise, function () {
        var invalideOrgId;
        return __generator(this, function (_a) {
            invalideOrgId = insureOrgId(orgId);
            if (invalideOrgId)
                return [2 /*return*/, invalideOrgId];
            return [2 /*return*/, clientV2_1.http("/projects", {
                    method: "GET",
                    headers: {
                        "X-Organization-ID": orgId
                    }
                })];
        });
    });
}
exports.getProjects = getProjects;
function deleteProject(orgId, projectId) {
    return __awaiter(this, void 0, Promise, function () {
        var invalidOrg;
        return __generator(this, function (_a) {
            invalidOrg = insureOrgId(orgId);
            if (invalidOrg)
                return [2 /*return*/, invalidOrg];
            return [2 /*return*/, clientV2_1.http("/projects/" + projectId, {
                    method: "DELETE",
                    headers: {
                        "X-Organization-ID": orgId
                    }
                })];
        });
    });
}
exports.deleteProject = deleteProject;
