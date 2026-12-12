## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] {[11,12] name[13,16] =[17,18] null[19,23] }[24,25] )[25,26] {[27,28] }[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: FunctionDeclaration[0,29]
    id: Identifier[9,10] name="x"
    params: ObjectPattern[11,25]
      properties: Property[13,23] shorthand kind="init"
        key: Identifier[13,16] name="set"
        value: AssignmentPattern[13,23]
          left: Identifier[13,16] name="set"
          right: Literal[19,23] raw="null"
    body: BlockStatement[27,29]
```

## prints {"mode":"beautify"}: code

```
function x({ set = null }) {}
```

## prints {"mode":"minify"}: code

```
function x({set=null}){}
```

## prints {"mode":"copy"}: code

```
function x({ set = null }) {}

```
