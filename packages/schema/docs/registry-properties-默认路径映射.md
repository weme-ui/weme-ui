# 默认路径映射 Schema

```txt
registry.schema.json#/properties/defaultPaths
```

将 registry item 类型映射到安装目标路径。用 "~~" 作为根路径别名。路径可使用别名，例如 "~~/components"。

| Abstract            | Extensible | Status         | Identifiable            | Custom Properties | Additional Properties | Access Restrictions | Defined In                                                                                 |
| :------------------ | :--------- | :------------- | :---------------------- | :---------------- | :-------------------- | :------------------ | :----------------------------------------------------------------------------------------- |
| Can be instantiated | No         | Unknown status | Unknown identifiability | Forbidden         | Allowed               | none                | [registry.schema.json\*](../../website/public/registry.schema.json "open original schema") |

## defaultPaths Type

`object` ([默认路径映射](registry-properties-默认路径映射.md))

## defaultPaths Constraints

**property names**: the names of all properties of this object must validate against the schema: [Untitled undefined type in Registry 配置](registry-properties-默认路径映射-propertynames.md "check type definition")

## defaultPaths Examples

```json
{
  "~": "src",
  "component": "~/components"
}
```

# defaultPaths Properties

| Property              | Type     | Required | Nullable       | Defined by                                                                                                                             |
| :-------------------- | :------- | :------- | :------------- | :------------------------------------------------------------------------------------------------------------------------------------- |
| Additional Properties | `string` | Optional | cannot be null | [Registry 配置](registry-properties-默认路径映射-additionalproperties.md "registry.schema.json#/properties/defaultPaths/additionalProperties") |

## Additional Properties

Additional properties are allowed, as long as they follow this schema:



* is optional

* Type: `string`

* cannot be null

* defined in: [Registry 配置](registry-properties-默认路径映射-additionalproperties.md "registry.schema.json#/properties/defaultPaths/additionalProperties")

### additionalProperties Type

`string`

### additionalProperties Constraints

**minimum length**: the minimum number of characters for this string is: `1`
