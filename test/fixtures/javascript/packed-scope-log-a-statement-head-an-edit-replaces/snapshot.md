## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[11,12] ([12,13] )[13,14] {[16,17] }[17,18] }[19,20] function[22,30] name[31,32] ([32,33] name[33,34] )[34,35] {[36,37] name[38,39] ;[39,40] }[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body[0]: ClassDeclaration[0,20]
    id: Identifier[6,7] name="P"
    body: ClassBody[8,20]
      body: MethodDefinition[11,18] kind="method"
        key: Identifier[11,12] name="m"
        value: FunctionExpression[12,18]
          body: BlockStatement[16,18]
  body[1]: FunctionDeclaration[22,42]
    id: Identifier[31,32] name="g"
    params: Identifier[33,34] name="a"
    body: BlockStatement[36,42]
      body: ExpressionStatement[38,40]
        expression: Identifier[38,39] name="a"
```

## prints {"mode":"beautify"}: code

```
class P {
  m() {}
}

function g(a) {
  a;
}
```

## prints {"mode":"minify"}: code

```
class P{m(){}}function g(a){a}
```

## prints {"mode":"copy"}: code

```
class P {
	m()
	{}
}

function g(a)
{ a; }

```
