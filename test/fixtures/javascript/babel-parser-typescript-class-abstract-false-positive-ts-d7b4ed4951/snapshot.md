## tokenizes: tokens

```
comment[0,62|2,62|0,2]// export[63,69] default[70,77] name[78,86] ;[86,87] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body: ExportDefaultDeclaration[63,87]
    declaration: Identifier[78,86] name="abstract"
```

## prints {"mode":"beautify"}: code

```
export default abstract;
```

## prints {"mode":"copy"}: code

```
// Exports an identifier, doesn't try parsing `abstract class`
export default abstract;

```
