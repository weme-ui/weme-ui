# 文件 Schema

```txt
registry.schema.json#/properties/items/items/properties/files
```

构成该 registry item 的文件列表。至少应列出主要源文件。

| Abstract            | Extensible | Status         | Identifiable            | Custom Properties | Additional Properties | Access Restrictions | Defined In                                                                                 |
| :------------------ | :--------- | :------------- | :---------------------- | :---------------- | :-------------------- | :------------------ | :----------------------------------------------------------------------------------------- |
| Can be instantiated | No         | Unknown status | Unknown identifiability | Forbidden         | Allowed               | none                | [registry.schema.json\*](../../website/public/registry.schema.json "open original schema") |

## files Type

`object[]` ([Registry item 文件](registry-properties-items-registry-item-properties-文件-registry-item-文件.md))

## files Examples

```json
{
  "path": "components/button/button.vue"
}
```
