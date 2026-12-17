## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] .[5,6] name[6,7] .[7,8] name[8,9] [[9,10] name[10,11] ][11,12] ([12,13] name[13,14] )[14,15] ([15,16] name[16,17] )[17,18] `[18,19] template[19,20] `[20,21] ;[21,22] name[23,24] =[25,26] new[27,30] name[31,32] ;[32,33] name[34,35] =[36,37] new[38,41] name[42,43] ([43,44] )[44,45] ;[45,46] name[47,48] =[49,50] new[51,54] name[55,56] .[56,57] name[57,58] ([58,59] )[59,60] ;[60,61] name[62,63] =[64,65] new[66,69] ([70,71] name[71,72] ([72,73] )[73,74] )[74,75] ([75,76] )[76,77] ;[77,78] name[79,80] =[81,82] new[83,86] new[87,90] name[91,92] ([92,93] )[93,94] ([94,95] )[95,96] ;[96,97] end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body[0]: ExpressionStatement[0,22]
    expression: AssignmentExpression[0,21] operator="="
      left: Identifier[0,1] name="x"
      right: TaggedTemplateExpression[4,21]
        tag: CallExpression[4,18]
          callee: CallExpression[4,15]
            callee: MemberExpression[4,12] computed
              object: MemberExpression[4,9]
                object: MemberExpression[4,7]
                  object: Identifier[4,5] name="a"
                  property: Identifier[6,7] name="b"
                property: Identifier[8,9] name="c"
              property: Identifier[10,11] name="d"
            arguments: Identifier[13,14] name="e"
          arguments: Identifier[16,17] name="f"
        quasi: TemplateLiteral[18,21]
          quasis: TemplateElement[19,20] value={"raw":"g","cooked":"g"} tail
  body[1]: ExpressionStatement[23,33]
    expression: AssignmentExpression[23,32] operator="="
      left: Identifier[23,24] name="x"
      right: NewExpression[27,32]
        callee: Identifier[31,32] name="A"
  body[2]: ExpressionStatement[34,46]
    expression: AssignmentExpression[34,45] operator="="
      left: Identifier[34,35] name="x"
      right: NewExpression[38,45]
        callee: Identifier[42,43] name="A"
  body[3]: ExpressionStatement[47,61]
    expression: AssignmentExpression[47,60] operator="="
      left: Identifier[47,48] name="x"
      right: NewExpression[51,60]
        callee: MemberExpression[55,58]
          object: Identifier[55,56] name="A"
          property: Identifier[57,58] name="B"
  body[4]: ExpressionStatement[62,78]
    expression: AssignmentExpression[62,77] operator="="
      left: Identifier[62,63] name="x"
      right: NewExpression[66,77]
        callee: CallExpression[71,74]
          callee: Identifier[71,72] name="a"
  body[5]: ExpressionStatement[79,97]
    expression: AssignmentExpression[79,96] operator="="
      left: Identifier[79,80] name="x"
      right: NewExpression[83,96]
        callee: NewExpression[87,94]
          callee: Identifier[91,92] name="A"
```

## prints {"mode":"beautify"}: code

```
x = a.b.c[d](e)(f)`g`;
x = new A();
x = new A();
x = new A.B();
x = new (a())();
x = new (new A())();
```

## prints {"mode":"minify"}: code

```
x=a.b.c[d](e)(f)`g`;x=new A;x=new A;x=new A.B;x=new(a());x=new(new A);
```

## prints {"mode":"copy"}: code

```
x = a.b.c[d](e)(f)`g`; x = new A; x = new A(); x = new A.B(); x = new (a())(); x = new new A()();
```
