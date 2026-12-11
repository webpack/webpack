## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] {[11,12] name[13,14] :[14,15] [[16,17] name[17,18] ][18,19] }[20,21] ,[21,22] [[23,24] {[24,25] name[26,27] }[28,29] ][29,30] )[30,31] {[32,33] }[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: FunctionDeclaration[0,34]
    id: Identifier[9,10] name="f"
    params[0]: ObjectPattern[11,21]
      properties: Property[13,19] kind="init"
        key: Identifier[13,14] name="a"
        value: ArrayPattern[16,19]
          elements: Identifier[17,18] name="b"
    params[1]: ArrayPattern[23,30]
      elements: ObjectPattern[24,29]
        properties: Property[26,27] shorthand kind="init"
          key: Identifier[26,27] name="c"
          value: Identifier[26,27] name="c"
    body: BlockStatement[32,34]
```

## prints {"mode":"beautify"}: code

```
function f({ a: [b] }, [{ c }]) {}
```

## prints {"mode":"minify"}: code

```
function f({a:[b]},[{c}]){}
```
