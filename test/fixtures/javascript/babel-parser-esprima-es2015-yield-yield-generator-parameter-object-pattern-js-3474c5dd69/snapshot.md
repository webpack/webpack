## tokenizes: tokens

```
function[0,8] *[9,10] name[10,11] ([11,12] {[12,13] name[13,18] :[18,19] name[20,21] }[21,22] )[22,23] {[23,24] }[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: FunctionDeclaration[0,25] generator
    id: Identifier[10,11] name="g"
    params: ObjectPattern[12,22]
      properties: Property[13,21] kind="init"
        key: Identifier[13,18] name="yield"
        value: Identifier[20,21] name="y"
    body: BlockStatement[23,25]
```

## prints {"mode":"beautify"}: code

```
function* g({ yield: y }) {}
```

## prints {"mode":"minify"}: code

```
function*g({yield:y}){}
```

## prints {"mode":"copy"}: code

```
function *g({yield: y}){}

```
