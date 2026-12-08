# 仓库 Schema

```txt
registry.schema.json#/properties/repository
```

该 registry 源代码仓库的 URL。

| Abstract            | Extensible | Status         | Identifiable            | Custom Properties | Additional Properties | Access Restrictions | Defined In                                                                                 |
| :------------------ | :--------- | :------------- | :---------------------- | :---------------- | :-------------------- | :------------------ | :----------------------------------------------------------------------------------------- |
| Can be instantiated | No         | Unknown status | Unknown identifiability | Forbidden         | Allowed               | none                | [registry.schema.json\*](../../website/public/registry.schema.json "open original schema") |

## repository Type

`string` ([仓库](registry-properties-仓库.md))

## repository Constraints

**minimum length**: the minimum number of characters for this string is: `1`

## repository Examples

```json
"https://github.com/weme-ui/slim"
```
