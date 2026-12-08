# Untitled object in Registry 配置 Schema

```txt
registry.schema.json#/properties/items/items/properties/cssVars/additionalProperties
```



| Abstract            | Extensible | Status         | Identifiable            | Custom Properties | Additional Properties | Access Restrictions | Defined In                                                                                 |
| :------------------ | :--------- | :------------- | :---------------------- | :---------------- | :-------------------- | :------------------ | :----------------------------------------------------------------------------------------- |
| Can be instantiated | No         | Unknown status | Unknown identifiability | Forbidden         | Allowed               | none                | [registry.schema.json\*](../../website/public/registry.schema.json "open original schema") |

## additionalProperties Type

`object` ([Details](registry-properties-items-registry-item-properties-css-变量-additionalproperties.md))

## additionalProperties Constraints

**property names**: the names of all properties of this object must validate against the schema: [Untitled string in Registry 配置](registry-properties-items-registry-item-properties-css-变量-additionalproperties-propertynames.md "check type definition")

# additionalProperties Properties

| Property              | Type     | Required | Nullable       | Defined by                                                                                                                                                                                                                        |
| :-------------------- | :------- | :------- | :------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Additional Properties | `string` | Optional | cannot be null | [Registry 配置](registry-properties-items-registry-item-properties-css-变量-additionalproperties-additionalproperties.md "registry.schema.json#/properties/items/items/properties/cssVars/additionalProperties/additionalProperties") |

## Additional Properties

Additional properties are allowed, as long as they follow this schema:



* is optional

* Type: `string`

* cannot be null

* defined in: [Registry 配置](registry-properties-items-registry-item-properties-css-变量-additionalproperties-additionalproperties.md "registry.schema.json#/properties/items/items/properties/cssVars/additionalProperties/additionalProperties")

### additionalProperties Type

`string`

### additionalProperties Constraints

**minimum length**: the minimum number of characters for this string is: `1`
