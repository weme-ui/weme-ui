# 中性色 Schema

```txt
config.schema.json#/properties/unocss/properties/colors/properties/neutral
```

项目主题的中性（灰阶）色 token。键为 token 名，值为 CSS 颜色字符串，通常使用 oklch。

| Abstract            | Extensible | Status         | Identifiable            | Custom Properties | Additional Properties | Access Restrictions | Defined In                                                                             |
| :------------------ | :--------- | :------------- | :---------------------- | :---------------- | :-------------------- | :------------------ | :------------------------------------------------------------------------------------- |
| Can be instantiated | No         | Unknown status | Unknown identifiability | Forbidden         | Allowed               | none                | [config.schema.json\*](../../website/public/config.schema.json "open original schema") |

## neutral Type

`object` ([中性色](config-properties-unocss-扩展-properties-自定义颜色-properties-中性色.md))

## neutral Constraints

**property names**: the names of all properties of this object must validate against the schema: [Untitled string in 项目配置](config-properties-unocss-扩展-properties-自定义颜色-properties-中性色-propertynames.md "check type definition")

## neutral Examples

```json
{
  "stone": "oklch(0.2 0 0)"
}
```

# neutral Properties

| Property              | Type     | Required | Nullable       | Defined by                                                                                                                                                                                    |
| :-------------------- | :------- | :------- | :------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Additional Properties | `string` | Optional | cannot be null | [项目配置](config-properties-unocss-扩展-properties-自定义颜色-properties-中性色-additionalproperties.md "config.schema.json#/properties/unocss/properties/colors/properties/neutral/additionalProperties") |

## Additional Properties

Additional properties are allowed, as long as they follow this schema:



* is optional

* Type: `string`

* cannot be null

* defined in: [项目配置](config-properties-unocss-扩展-properties-自定义颜色-properties-中性色-additionalproperties.md "config.schema.json#/properties/unocss/properties/colors/properties/neutral/additionalProperties")

### additionalProperties Type

`string`

### additionalProperties Constraints

**minimum length**: the minimum number of characters for this string is: `1`
