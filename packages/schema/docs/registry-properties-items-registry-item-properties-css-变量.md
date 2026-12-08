# CSS 变量 Schema

```txt
registry.schema.json#/properties/items/items/properties/cssVars
```

安装该 item 时注入的 CSS 自定义属性。取值会合并进 UnoCSS preset options，嵌套结构为 theme-key → variable-name → value。

| Abstract            | Extensible | Status         | Identifiable            | Custom Properties | Additional Properties | Access Restrictions | Defined In                                                                                 |
| :------------------ | :--------- | :------------- | :---------------------- | :---------------- | :-------------------- | :------------------ | :----------------------------------------------------------------------------------------- |
| Can be instantiated | No         | Unknown status | Unknown identifiability | Forbidden         | Allowed               | none                | [registry.schema.json\*](../../website/public/registry.schema.json "open original schema") |

## cssVars Type

`object` ([CSS 变量](registry-properties-items-registry-item-properties-css-变量.md))

## cssVars Constraints

**property names**: the names of all properties of this object must validate against the schema: [Untitled string in Registry 配置](registry-properties-items-registry-item-properties-css-变量-propertynames.md "check type definition")

## cssVars Examples

```json
{
  "card": {
    "bg-color": "oklch(0.55 0.2 250)"
  }
}
```

# cssVars Properties

| Property              | Type     | Required | Nullable       | Defined by                                                                                                                                                                              |
| :-------------------- | :------- | :------- | :------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Additional Properties | `object` | Optional | cannot be null | [Registry 配置](registry-properties-items-registry-item-properties-css-变量-additionalproperties.md "registry.schema.json#/properties/items/items/properties/cssVars/additionalProperties") |

## Additional Properties

Additional properties are allowed, as long as they follow this schema:



* is optional

* Type: `object` ([Details](registry-properties-items-registry-item-properties-css-变量-additionalproperties.md))

* cannot be null

* defined in: [Registry 配置](registry-properties-items-registry-item-properties-css-变量-additionalproperties.md "registry.schema.json#/properties/items/items/properties/cssVars/additionalProperties")

### additionalProperties Type

`object` ([Details](registry-properties-items-registry-item-properties-css-变量-additionalproperties.md))

### additionalProperties Constraints

**property names**: the names of all properties of this object must validate against the schema: [Untitled string in Registry 配置](registry-properties-items-registry-item-properties-css-变量-additionalproperties-propertynames.md "check type definition")
