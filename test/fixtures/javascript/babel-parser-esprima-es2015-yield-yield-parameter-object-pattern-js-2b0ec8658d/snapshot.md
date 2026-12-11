## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] {[11,12] name[12,17] :[17,18] name[19,20] }[20,21] )[21,22] {[22,23] }[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: FunctionDeclaration[0,24]
    id: Identifier[9,10] name="f"
    params: ObjectPattern[11,21]
      properties: Property[12,20] kind="init"
        key: Identifier[12,17] name="yield"
        value: Identifier[19,20] name="y"
    body: BlockStatement[22,24]
```

## prints {"mode":"beautify"}: code

```
function f({ yield: y }) {}
```

## prints {"mode":"minify"}: code

```
function f({yield:y}){}
```

## prints {"mode":"copy"}: code

```
function f({yield: y}){}

```
