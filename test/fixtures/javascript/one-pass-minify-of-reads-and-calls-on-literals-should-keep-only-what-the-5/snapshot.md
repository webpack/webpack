## tokenizes: tokens

```
([0,1] class[1,6] {[6,7] [[7,8] name[8,9] ([9,10] )[10,11] ][11,12] ([12,13] )[13,14] {[14,15] }[15,16] name[16,22] [[22,23] string[23,34|24,33]="prototype" ][34,35] ([35,36] )[36,37] {[37,38] }[38,39] }[39,40] )[40,41] ,[41,42] ([42,43] class[43,48] {[48,49] [[49,50] name[50,51] ([51,52] )[52,53] ][53,54] ;[54,55] name[55,61] [[61,62] string[62,73|63,72]="prototype" ][73,74] =[74,75] num[75,76] }[76,77] )[77,78] ,[78,79] ([79,80] class[80,85] {[85,86] [[86,87] name[87,88] ([88,89] )[89,90] ][90,91] ;[91,92] name[92,98] [[98,99] name[99,100] ([100,101] )[101,102] ][102,103] =[103,104] num[104,105] }[105,106] )[106,107] ;[107,108] end=108
```

## parses: tree

```
Program[0,108] sourceType="module"
  body: ExpressionStatement[0,108]
    expression: SequenceExpression[0,107]
      expressions[0]: ClassExpression[1,40]
        body: ClassBody[6,40]
          body[0]: MethodDefinition[7,16] computed kind="method"
            key: CallExpression[8,11]
              callee: Identifier[8,9] name="a"
            value: FunctionExpression[12,16]
              body: BlockStatement[14,16]
          body[1]: MethodDefinition[16,39] computed static kind="method"
            key: Literal[23,34] value="prototype" raw="\"prototype\""
            value: FunctionExpression[35,39]
              body: BlockStatement[37,39]
      expressions[1]: ClassExpression[43,77]
        body: ClassBody[48,77]
          body[0]: PropertyDefinition[49,55] computed
            key: CallExpression[50,53]
              callee: Identifier[50,51] name="a"
          body[1]: PropertyDefinition[55,76] computed static
            key: Literal[62,73] value="prototype" raw="\"prototype\""
            value: Literal[75,76] value=1 raw="1"
      expressions[2]: ClassExpression[80,106]
        body: ClassBody[85,106]
          body[0]: PropertyDefinition[86,92] computed
            key: CallExpression[87,90]
              callee: Identifier[87,88] name="a"
          body[1]: PropertyDefinition[92,105] computed static
            key: CallExpression[99,102]
              callee: Identifier[99,100] name="k"
            value: Literal[104,105] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  class {
    [a()]() {}
    static ["prototype"]() {}
  }
),
class {
  [a()];
  static ["prototype"]=1;
},
class {
  [a()];
  static [k()]=1;
};
```

## prints {"mode":"minify"}: code

```
(class{[a()](){}static["prototype"](){}}),class{[a()];static["prototype"]=1},class{[a()];static[k()]=1};
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(class{[a()](){}static["prototype"](){}});(class{[a()];static["prototype"]=1});(class{[a()];static[k()]=1});
```

## prints {"mode":"copy"}: code

```
(class{[a()](){}static["prototype"](){}}),(class{[a()];static["prototype"]=1}),(class{[a()];static[k()]=1});
```
