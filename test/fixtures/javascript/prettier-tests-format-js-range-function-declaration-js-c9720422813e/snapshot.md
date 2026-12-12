## tokenizes: tokens

```
function[0,8] name[9,13] ([14,15] {[16,17] name[17,18] =[18,19] num[19,20] ,[20,21] name[26,27] =[32,33] num[36,37] }[42,43] )[49,50] {[51,52] }[52,53] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: FunctionDeclaration[0,53]
    id: Identifier[9,13] name="ugly"
    params: ObjectPattern[16,43]
      properties[0]: Property[17,20] shorthand kind="init"
        key: Identifier[17,18] name="a"
        value: AssignmentPattern[17,20]
          left: Identifier[17,18] name="a"
          right: Literal[19,20] value=1 raw="1"
      properties[1]: Property[26,37] shorthand kind="init"
        key: Identifier[26,27] name="b"
        value: AssignmentPattern[26,37]
          left: Identifier[26,27] name="b"
          right: Literal[36,37] value=2 raw="2"
    body: BlockStatement[51,53]
```

## prints {"mode":"beautify"}: code

```
function ugly({ a = 1, b = 2 }) {}
```

## prints {"mode":"minify"}: code

```
function ugly({a=1,b=2}){}
```

## prints {"mode":"copy"}: code

```
function ugly ( {a=1,     b     =   2     }      ) {}

```
