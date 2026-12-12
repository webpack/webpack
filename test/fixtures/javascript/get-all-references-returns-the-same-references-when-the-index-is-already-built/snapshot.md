## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] ([11,12] )[12,13] {[14,15] return[16,22] name[23,24] ;[24,25] }[26,27] }[28,29] name[30,31] ;[31,32] class[33,38] name[39,40] {[41,42] name[43,44] ([44,45] )[45,46] {[47,48] return[49,55] name[56,57] ;[57,58] }[59,60] }[61,62] name[63,64] ;[64,65] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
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
  body[2]: ClassDeclaration[33,62]
    id: Identifier[39,40] name="D"
    body: ClassBody[41,62]
      body: MethodDefinition[43,60] kind="method"
        key: Identifier[43,44] name="n"
        value: FunctionExpression[44,60]
          body: BlockStatement[47,60]
            body: ReturnStatement[49,58]
              argument: Identifier[56,57] name="D"
  body[3]: ExpressionStatement[63,65]
    expression: Identifier[63,64] name="D"
```

## prints {"mode":"beautify"}: code

```
class C {
  m() {
    return C;
  }
}
C;
class D {
  n() {
    return D;
  }
}
D;
```

## prints {"mode":"minify"}: code

```
class C{m(){return C}}C;class D{n(){return D}}D;
```

## prints {"mode":"copy"}: code

```
class C { m() { return C; } }
C;
class D { n() { return D; } }
D;
```
