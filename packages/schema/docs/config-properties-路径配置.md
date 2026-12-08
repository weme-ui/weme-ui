# 路径配置 Schema

```txt
config.schema.json#/properties/paths
```

项目路径配置。将 registry item 类型映射到安装目标路径。用 "~~" 作为根路径别名。路径可使用别名，例如 "~~/components"。

| Abstract            | Extensible | Status         | Identifiable            | Custom Properties | Additional Properties | Access Restrictions | Defined In                                                                             |
| :------------------ | :--------- | :------------- | :---------------------- | :---------------- | :-------------------- | :------------------ | :------------------------------------------------------------------------------------- |
| Can be instantiated | No         | Unknown status | Unknown identifiability | Forbidden         | Allowed               | none                | [config.schema.json\*](../../website/public/config.schema.json "open original schema") |

## paths Type

`object` ([路径配置](config-properties-路径配置.md))

## paths Constraints

**property names**: the names of all properties of this object must validate against the schema: [Untitled undefined type in 项目配置](config-properties-路径配置-propertynames.md "check type definition")

## paths Examples

```json
{
  "~": "src",
  "component": "~/components"
}
```

# paths Properties

| Property              | Type     | Required | Nullable       | Defined by                                                                                                         |
| :-------------------- | :------- | :------- | :------------- | :----------------------------------------------------------------------------------------------------------------- |
| Additional Properties | `string` | Optional | cannot be null | [项目配置](config-properties-路径配置-additionalproperties.md "config.schema.json#/properties/paths/additionalProperties") |

## Additional Properties

Additional properties are allowed, as long as they follow this schema:



* is optional

* Type: `string`

* cannot be null

* defined in: [项目配置](config-properties-路径配置-additionalproperties.md "config.schema.json#/properties/paths/additionalProperties")

### additionalProperties Type

`string`

### additionalProperties Constraints

**minimum length**: the minimum number of characters for this string is: `1`
