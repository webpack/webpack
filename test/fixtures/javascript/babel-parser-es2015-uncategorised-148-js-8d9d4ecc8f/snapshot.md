## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] {[11,12] [[12,13] name[13,14] ][14,15] :[15,16] name[17,18] }[18,19] )[19,20] {[21,22] }[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: FunctionDeclaration[0,23]
    id: Identifier[9,10] name="f"
    params: ObjectPattern[11,19]
      properties: Property[12,18] computed kind="init"
        key: Identifier[13,14] name="x"
        value: Identifier[17,18] name="y"
    body: BlockStatement[21,23]
```

## prints {"mode":"beautify"}: code

```
function f({ [x]: y }) {}
```

## prints {"mode":"minify"}: code

```
function f({[x]:y}){}
```

## prints {"mode":"copy"}: code

```
function f({[x]: y}) {}
```
