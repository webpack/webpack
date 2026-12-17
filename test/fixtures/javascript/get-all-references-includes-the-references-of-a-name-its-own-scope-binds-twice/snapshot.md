## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] ([11,12] )[12,13] {[14,15] return[16,22] name[23,24] ;[24,25] }[26,27] }[28,29] name[30,31] ;[31,32] new[33,36] name[37,38] ([38,39] )[39,40] ;[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body[0]: ClassDeclaration[0,29]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,29]
      body: MethodDefinition[10,27] kind="method"
        key: Identifier[10,11] name="m"
        value: FunctionExpression[11,27]
          body: BlockStatement[14,27]
            body: ReturnStatement[16,25]
              argument: Identifier[23,24] name="C"
  body[1]: ExpressionStatement[30,32]
    expression: Identifier[30,31] name="C"
  body[2]: ExpressionStatement[33,41]
    expression: NewExpression[33,40]
      callee: Identifier[37,38] name="C"
```

## prints {"mode":"beautify"}: code

```
class C {
  m() {
    return C;
  }
}
C;
new C();
```

## prints {"mode":"minify"}: code

```
class C{m(){return C}}C;new C;
```

## prints {"mode":"copy"}: code

```
class C { m() { return C; } }
C;
new C();
```
