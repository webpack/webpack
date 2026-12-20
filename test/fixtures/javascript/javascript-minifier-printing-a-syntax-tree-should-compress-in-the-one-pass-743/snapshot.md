## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] typeof[12,18] class[19,24] {[25,26] }[26,27] ,[27,28] typeof[29,35] class[36,41] {[42,43] name[44,45] ([45,46] )[46,47] {[48,49] }[49,50] name[51,57] name[58,59] ([59,60] )[60,61] {[62,63] }[63,64] name[65,66] =[67,68] name[69,70] ([70,71] )[71,72] ;[72,73] }[74,75] ,[75,76] typeof[77,83] class[84,89] extends[90,97] name[98,99] {[100,101] }[101,102] )[102,103] ;[103,104] name[105,112] .[112,113] name[113,116] ([116,117] typeof[117,123] class[124,129] {[130,131] name[132,138] name[139,140] =[141,142] name[143,144] ([144,145] )[145,146] ;[146,147] }[148,149] ,[149,150] typeof[151,157] class[158,163] {[164,165] [[166,167] name[167,168] ([168,169] )[169,170] ][170,171] ([171,172] )[172,173] {[174,175] }[175,176] }[177,178] ,[178,179] typeof[180,186] class[187,192] {[193,194] name[195,201] {[202,203] name[204,205] ([205,206] )[206,207] ;[207,208] }[209,210] }[211,212] )[212,213] ;[213,214] end=215
```

## parses: tree

```
Program[0,215] sourceType="module"
  body[0]: ExpressionStatement[0,104]
    expression: CallExpression[0,103]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: UnaryExpression[12,27] prefix operator="typeof"
        argument: ClassExpression[19,27]
          body: ClassBody[25,27]
      arguments[1]: UnaryExpression[29,75] prefix operator="typeof"
        argument: ClassExpression[36,75]
          body: ClassBody[42,75]
            body[0]: MethodDefinition[44,50] kind="method"
              key: Identifier[44,45] name="a"
              value: FunctionExpression[45,50]
                body: BlockStatement[48,50]
            body[1]: MethodDefinition[51,64] static kind="method"
              key: Identifier[58,59] name="b"
              value: FunctionExpression[59,64]
                body: BlockStatement[62,64]
            body[2]: PropertyDefinition[65,73]
              key: Identifier[65,66] name="c"
              value: CallExpression[69,72]
                callee: Identifier[69,70] name="f"
      arguments[2]: UnaryExpression[77,102] prefix operator="typeof"
        argument: ClassExpression[84,102]
          superClass: Identifier[98,99] name="A"
          body: ClassBody[100,102]
  body[1]: ExpressionStatement[105,214]
    expression: CallExpression[105,213]
      callee: MemberExpression[105,116]
        object: Identifier[105,112] name="console"
        property: Identifier[113,116] name="log"
      arguments[0]: UnaryExpression[117,149] prefix operator="typeof"
        argument: ClassExpression[124,149]
          body: ClassBody[130,149]
            body: PropertyDefinition[132,147] static
              key: Identifier[139,140] name="x"
              value: CallExpression[143,146]
                callee: Identifier[143,144] name="f"
      arguments[1]: UnaryExpression[151,178] prefix operator="typeof"
        argument: ClassExpression[158,178]
          body: ClassBody[164,178]
            body: MethodDefinition[166,176] computed kind="method"
              key: CallExpression[167,170]
                callee: Identifier[167,168] name="f"
              value: FunctionExpression[171,176]
                body: BlockStatement[174,176]
      arguments[2]: UnaryExpression[180,212] prefix operator="typeof"
        argument: ClassExpression[187,212]
          body: ClassBody[193,212]
            body: StaticBlock[195,210]
              body: ExpressionStatement[204,208]
                expression: CallExpression[204,207]
                  callee: Identifier[204,205] name="f"
```

## prints {"mode":"beautify"}: code

```
console.log(
  typeof class {},
  typeof class {
    a() {}
    static b() {}
    c=f();
  },
  typeof class extends A {}
);
console.log(
  typeof class {
    static x=f();
  },
  typeof class {
    [f()]() {}
  },
  typeof class {
    static {
      f();
    }
  }
);
```

## prints {"mode":"minify"}: code

```
console.log(typeof class{},typeof class{a(){}static b(){}c=f()},typeof class extends A{});console.log(typeof class{static x=f()},typeof class{[f()](){}},typeof class{static{f()}});
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
console.log("function","function",typeof class extends A{}),console.log(typeof class{static x=f()},typeof class{[f()](){}},typeof class{static{f()}});
```

## prints {"mode":"copy"}: code

```
console.log(typeof class {}, typeof class { a() {} static b() {} c = f(); }, typeof class extends A {});
console.log(typeof class { static x = f(); }, typeof class { [f()]() {} }, typeof class { static { f(); } });

```
