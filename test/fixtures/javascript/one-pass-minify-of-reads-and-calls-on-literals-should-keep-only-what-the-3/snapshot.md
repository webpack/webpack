## tokenizes: tokens

```
([0,1] class[1,6] {[6,7] [[7,8] name[8,9] ][9,10] ;[10,11] name[11,17] name[18,19] =[19,20] name[20,21] ([21,22] )[22,23] }[23,24] )[24,25] ,[25,26] ([26,27] class[27,32] {[32,33] [[33,34] name[34,35] ][35,36] ;[36,37] name[37,43] {[43,44] name[44,45] ([45,46] )[46,47] }[47,48] }[48,49] )[49,50] ,[50,51] ([51,52] class[52,57] extends[58,65] name[66,67] {[67,68] [[68,69] name[69,70] ][70,71] }[71,72] )[72,73] ,[73,74] ([74,75] class[75,80] {[80,81] name[81,87] [[87,88] name[88,89] ([89,90] )[90,91] ][91,92] =[92,93] num[93,94] }[94,95] )[95,96] ,[96,97] ([97,98] class[98,103] {[103,104] name[104,110] [[110,111] string[111,122|112,121]="prototype" ][122,123] ([123,124] )[124,125] {[125,126] }[126,127] }[127,128] )[128,129] ,[129,130] ([130,131] class[131,136] name[137,138] {[138,139] [[139,140] name[140,141] ([141,142] ([142,143] )[143,144] =>[144,146] name[146,147] )[147,148] ][148,149] ([149,150] )[150,151] {[151,152] }[152,153] }[153,154] )[154,155] ;[155,156] end=156
```

## parses: tree

```
Program[0,156] sourceType="module"
  body: ExpressionStatement[0,156]
    expression: SequenceExpression[0,155]
      expressions[0]: ClassExpression[1,24]
        body: ClassBody[6,24]
          body[0]: PropertyDefinition[7,11] computed
            key: Identifier[8,9] name="a"
          body[1]: PropertyDefinition[11,23] static
            key: Identifier[18,19] name="b"
            value: CallExpression[20,23]
              callee: Identifier[20,21] name="f"
      expressions[1]: ClassExpression[27,49]
        body: ClassBody[32,49]
          body[0]: PropertyDefinition[33,37] computed
            key: Identifier[34,35] name="a"
          body[1]: StaticBlock[37,48]
            body: ExpressionStatement[44,47]
              expression: CallExpression[44,47]
                callee: Identifier[44,45] name="f"
      expressions[2]: ClassExpression[52,72]
        superClass: Identifier[66,67] name="B"
        body: ClassBody[67,72]
          body: PropertyDefinition[68,71] computed
            key: Identifier[69,70] name="a"
      expressions[3]: ClassExpression[75,95]
        body: ClassBody[80,95]
          body: PropertyDefinition[81,94] computed static
            key: CallExpression[88,91]
              callee: Identifier[88,89] name="f"
            value: Literal[93,94] value=1 raw="1"
      expressions[4]: ClassExpression[98,128]
        body: ClassBody[103,128]
          body: MethodDefinition[104,127] computed static kind="method"
            key: Literal[111,122] value="prototype" raw="\"prototype\""
            value: FunctionExpression[123,127]
              body: BlockStatement[125,127]
      expressions[5]: ClassExpression[131,154]
        id: Identifier[137,138] name="C"
        body: ClassBody[138,154]
          body: MethodDefinition[139,153] computed kind="method"
            key: CallExpression[140,148]
              callee: Identifier[140,141] name="r"
              arguments: ArrowFunctionExpression[142,147] expression
                body: Identifier[146,147] name="C"
            value: FunctionExpression[149,153]
              body: BlockStatement[151,153]
```

## prints {"mode":"beautify"}: code

```
(
  class {
    [a];
    static b=f();
  }
),
class {
  [a];
  static {
    f();
  }
},
class extends B {
  [a];
},
class {
  static [f()]=1;
},
class {
  static ["prototype"]() {}
},
class C {
  [r(() => C)]() {}
};
```

## prints {"mode":"minify"}: code

```
(class{[a];static b=f()}),class{[a];static{f()}},class extends B{[a]},class{static[f()]=1},class{static["prototype"](){}},class C{[r(()=>C)](){}};
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(class{[a];static b=f()});(class{[a];static{f()}});(class extends B{[a]});(class{static[f()]=1});(class{static["prototype"](){}});(class C{[r(()=>C)](){}});
```

## prints {"mode":"copy"}: code

```
(class{[a];static b=f()}),(class{[a];static{f()}}),(class extends B{[a]}),(class{static[f()]=1}),(class{static["prototype"](){}}),(class C{[r(()=>C)](){}});
```
