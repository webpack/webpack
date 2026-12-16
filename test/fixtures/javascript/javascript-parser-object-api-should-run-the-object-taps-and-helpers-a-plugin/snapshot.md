## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] ([11,12] )[12,13] {[14,15] }[15,16] }[17,18] name[19,20] .[20,21] name[21,22] ;[22,23] new[24,27] name[28,34] ([34,35] )[35,36] ;[36,37] null[38,42] ?.[42,44] name[44,45] ;[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body[0]: ClassDeclaration[0,18]
    id: Identifier[6,7] name="K"
    body: ClassBody[8,18]
      body: MethodDefinition[10,16] kind="method"
        key: Identifier[10,11] name="m"
        value: FunctionExpression[11,16]
          body: BlockStatement[14,16]
  body[1]: ExpressionStatement[19,23]
    expression: MemberExpression[19,22]
      object: Identifier[19,20] name="o"
      property: Identifier[21,22] name="a"
  body[2]: ExpressionStatement[24,37]
    expression: NewExpression[24,36]
      callee: Identifier[28,34] name="RegExp"
  body[3]: ExpressionStatement[38,46]
    expression: ChainExpression[38,45]
      expression: MemberExpression[38,45] optional
        object: Literal[38,42] raw="null"
        property: Identifier[44,45] name="b"
```

## prints {"mode":"beautify"}: code

```
class K {
  m() {}
}
o.a;
new RegExp();
null?.b;
```

## prints {"mode":"minify"}: code

```
class K{m(){}}o.a;new RegExp;null?.b;
```

## prints {"mode":"copy"}: code

```
class K { m() {} }
o.a;
new RegExp();
null?.b;

```
