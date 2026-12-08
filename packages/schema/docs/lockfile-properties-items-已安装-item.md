# 已安装 item Schema

```txt
lockfile.schema.json#/properties/items/items
```

已安装进项目的 registry item。记录来源 registry 以及实际写入的文件。

| Abstract            | Extensible | Status         | Identifiable | Custom Properties | Additional Properties | Access Restrictions | Defined In                                                                                 |
| :------------------ | :--------- | :------------- | :----------- | :---------------- | :-------------------- | :------------------ | :----------------------------------------------------------------------------------------- |
| Can be instantiated | No         | Unknown status | No           | Forbidden         | Forbidden             | none                | [lockfile.schema.json\*](../../website/public/lockfile.schema.json "open original schema") |

## items Type

`object` ([已安装 item](lockfile-properties-items-已安装-item.md))

## items Examples

```json
{
  "registry": "weme-ui/slim",
  "repo": "https://github.com/weme-ui/slim",
  "prefix": "ui",
  "files": [
    {
      "source": "components/button/button.vue",
      "dest": "src/components/ui/button/button.vue"
    }
  ]
}
```

# items Properties

| Property              | Type     | Required | Nullable       | Defined by                                                                                                                             |
| :-------------------- | :------- | :------- | :------------- | :------------------------------------------------------------------------------------------------------------------------------------- |
| [name](#name)         | `string` | Required | cannot be null | [项目锁定文件](lockfile-properties-items-已安装-item-properties-名称.md "lockfile.schema.json#/properties/items/items/properties/name")           |
| [type](#type)         | `string` | Optional | cannot be null | [项目锁定文件](lockfile-properties-items-已安装-item-properties-类型.md "lockfile.schema.json#/properties/items/items/properties/type")           |
| [registry](#registry) | `string` | Required | cannot be null | [项目锁定文件](lockfile-properties-items-已安装-item-properties-registry.md "lockfile.schema.json#/properties/items/items/properties/registry") |
| [repo](#repo)         | `string` | Optional | cannot be null | [项目锁定文件](lockfile-properties-items-已安装-item-properties-仓库.md "lockfile.schema.json#/properties/items/items/properties/repo")           |
| [branch](#branch)     | `string` | Optional | cannot be null | [项目锁定文件](lockfile-properties-items-已安装-item-properties-分支.md "lockfile.schema.json#/properties/items/items/properties/branch")         |
| [prefix](#prefix)     | `string` | Optional | cannot be null | [项目锁定文件](lockfile-properties-items-已安装-item-properties-前缀.md "lockfile.schema.json#/properties/items/items/properties/prefix")         |
| [files](#files)       | `array`  | Required | cannot be null | [项目锁定文件](lockfile-properties-items-已安装-item-properties-文件.md "lockfile.schema.json#/properties/items/items/properties/files")          |

## name

该已安装 item 的名称。

`name`

* is required

* Type: `string` ([名称](lockfile-properties-items-已安装-item-properties-名称.md))

* cannot be null

* defined in: [项目锁定文件](lockfile-properties-items-已安装-item-properties-名称.md "lockfile.schema.json#/properties/items/items/properties/name")

### name Type

`string` ([名称](lockfile-properties-items-已安装-item-properties-名称.md))

### name Constraints

**minimum length**: the minimum number of characters for this string is: `1`

### name Examples

```json
"button"
```

## type

该已安装 item 的类型。

`type`

* is optional

* Type: `string` ([类型](lockfile-properties-items-已安装-item-properties-类型.md))

* cannot be null

* defined in: [项目锁定文件](lockfile-properties-items-已安装-item-properties-类型.md "lockfile.schema.json#/properties/items/items/properties/type")

### type Type

`string` ([类型](lockfile-properties-items-已安装-item-properties-类型.md))

### type Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value          | Explanation |
| :------------- | :---------- |
| `"component"`  |             |
| `"composable"` |             |
| `"block"`      |             |
| `"layout"`     |             |
| `"page"`       |             |
| `"util"`       |             |
| `"theme"`      |             |

### type Default Value

The default value is:

```json
"component"
```

### type Examples

```json
"component"
```

## registry

该已安装 item 来源的 registry，形式为 "owner/registry"。

`registry`

* is required

* Type: `string` ([Registry](lockfile-properties-items-已安装-item-properties-registry.md))

* cannot be null

* defined in: [项目锁定文件](lockfile-properties-items-已安装-item-properties-registry.md "lockfile.schema.json#/properties/items/items/properties/registry")

### registry Type

`string` ([Registry](lockfile-properties-items-已安装-item-properties-registry.md))

### registry Constraints

**minimum length**: the minimum number of characters for this string is: `1`

**pattern**: the string must match the following regular expression:&#x20;

```regexp
^[^/]+\/[^/]+$
```

[try pattern](https://regexr.com/?expression=%5E%5B%5E%2F%5D%2B%5C%2F%5B%5E%2F%5D%2B%24 "try regular expression with regexr.com")

### registry Examples

```json
"weme-ui/slim"
```

## repo

安装该 item 时解析所得的 registry 源仓库。

`repo`

* is optional

* Type: `string` ([仓库](lockfile-properties-items-已安装-item-properties-仓库.md))

* cannot be null

* defined in: [项目锁定文件](lockfile-properties-items-已安装-item-properties-仓库.md "lockfile.schema.json#/properties/items/items/properties/repo")

### repo Type

`string` ([仓库](lockfile-properties-items-已安装-item-properties-仓库.md))

### repo Constraints

**minimum length**: the minimum number of characters for this string is: `1`

### repo Examples

```json
"https://github.com/weme-ui/slim"
```

## branch

要拉取的仓库分支。

`branch`

* is optional

* Type: `string` ([分支](lockfile-properties-items-已安装-item-properties-分支.md))

* cannot be null

* defined in: [项目锁定文件](lockfile-properties-items-已安装-item-properties-分支.md "lockfile.schema.json#/properties/items/items/properties/branch")

### branch Type

`string` ([分支](lockfile-properties-items-已安装-item-properties-分支.md))

### branch Constraints

**minimum length**: the minimum number of characters for this string is: `1`

### branch Examples

```json
"v2"
```

## prefix

安装该 item 时应用的前缀，用于在同一项目存在多个 registry 时隔离文件命名空间。

`prefix`

* is optional

* Type: `string` ([前缀](lockfile-properties-items-已安装-item-properties-前缀.md))

* cannot be null

* defined in: [项目锁定文件](lockfile-properties-items-已安装-item-properties-前缀.md "lockfile.schema.json#/properties/items/items/properties/prefix")

### prefix Type

`string` ([前缀](lockfile-properties-items-已安装-item-properties-前缀.md))

### prefix Constraints

**minimum length**: the minimum number of characters for this string is: `1`

### prefix Examples

```json
"ui"
```

## files

为该 item 写入项目的文件列表，每项含 registry 源路径与项目目标路径。

`files`

* is required

* Type: `object[]` ([已安装文件](lockfile-properties-items-已安装-item-properties-文件-已安装文件.md))

* cannot be null

* defined in: [项目锁定文件](lockfile-properties-items-已安装-item-properties-文件.md "lockfile.schema.json#/properties/items/items/properties/files")

### files Type

`object[]` ([已安装文件](lockfile-properties-items-已安装-item-properties-文件-已安装文件.md))

### files Examples

```json
{
  "source": "components/button/button.vue",
  "dest": "src/components/ui/button/button.vue"
}
```
