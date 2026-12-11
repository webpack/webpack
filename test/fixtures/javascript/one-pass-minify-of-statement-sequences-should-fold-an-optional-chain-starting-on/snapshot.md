## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] num[6,7] ;[7,8] function[8,16] name[17,18] ([18,19] )[19,20] {[20,21] name[21,22] ++/--[22,24] ;[24,25] return[25,31] num[32,33] }[33,34] name[34,41] .[41,42] name[42,45] ([45,46] null[46,50] ?.[50,52] [[52,53] name[53,54] ([54,55] )[55,56] ][56,57] ,[57,58] ([58,59] void[59,63] num[64,65] )[65,66] ?.[66,68] name[68,69] .[69,70] name[70,71] ([71,72] name[72,73] ([73,74] )[74,75] )[75,76] ,[76,77] ([77,78] null[78,82] ?.[82,84] name[84,85] )[85,86] ?.[86,88] name[88,89] ,[89,90] typeof[90,96] null[97,101] ?.[101,103] name[103,104] ,[104,105] ([105,106] num[106,107] ,[107,108] null[108,112] )[112,113] ?.[113,115] name[115,116] )[116,117] ;[117,118] null[118,122] ?.[122,124] [[124,125] name[125,126] ([126,127] )[127,128] ][128,129] ;[129,130] name[130,137] .[137,138] name[138,141] ([141,142] name[142,143] )[143,144] end=144
```

## parses: tree

```
Program[0,144] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,5] name="n"
      init: Literal[6,7] value=0 raw="0"
  body[1]: FunctionDeclaration[8,34]
    id: Identifier[17,18] name="f"
    body: BlockStatement[20,34]
      body[0]: ExpressionStatement[21,25]
        expression: UpdateExpression[21,24] operator="++"
          argument: Identifier[21,22] name="n"
      body[1]: ReturnStatement[25,33]
        argument: Literal[32,33] value=1 raw="1"
  body[2]: ExpressionStatement[34,118]
    expression: CallExpression[34,117]
      callee: MemberExpression[34,45]
        object: Identifier[34,41] name="console"
        property: Identifier[42,45] name="log"
      arguments[0]: ChainExpression[46,57]
        expression: MemberExpression[46,57] computed optional
          object: Literal[46,50] raw="null"
          property: CallExpression[53,56]
            callee: Identifier[53,54] name="f"
      arguments[1]: ChainExpression[58,76]
        expression: CallExpression[58,76]
          callee: MemberExpression[58,71]
            object: MemberExpression[58,69] optional
              object: UnaryExpression[59,65] prefix operator="void"
                argument: Literal[64,65] value=0 raw="0"
              property: Identifier[68,69] name="a"
            property: Identifier[70,71] name="b"
          arguments: CallExpression[72,75]
            callee: Identifier[72,73] name="f"
      arguments[2]: ChainExpression[77,89]
        expression: MemberExpression[77,89] optional
          object: ChainExpression[78,85]
            expression: MemberExpression[78,85] optional
              object: Literal[78,82] raw="null"
              property: Identifier[84,85] name="a"
          property: Identifier[88,89] name="b"
      arguments[3]: UnaryExpression[90,104] prefix operator="typeof"
        argument: ChainExpression[97,104]
          expression: MemberExpression[97,104] optional
            object: Literal[97,101] raw="null"
            property: Identifier[103,104] name="a"
      arguments[4]: ChainExpression[105,116]
        expression: MemberExpression[105,116] optional
          object: SequenceExpression[106,112]
            expressions[0]: Literal[106,107] value=1 raw="1"
            expressions[1]: Literal[108,112] raw="null"
          property: Identifier[115,116] name="a"
  body[3]: ExpressionStatement[118,130]
    expression: ChainExpression[118,129]
      expression: MemberExpression[118,129] computed optional
        object: Literal[118,122] raw="null"
        property: CallExpression[125,128]
          callee: Identifier[125,126] name="f"
  body[4]: ExpressionStatement[130,144]
    expression: CallExpression[130,144]
      callee: MemberExpression[130,141]
        object: Identifier[130,137] name="console"
        property: Identifier[138,141] name="log"
      arguments: Identifier[142,143] name="n"
```

## prints {"mode":"beautify"}: code

```
var n = 0;
function f() {
  n++;
  return 1;
}
console.log(
  null?.[f()],
  (void 0)?.a.b(f()),
  (null?.a)?.b,
  typeof null?.a,
  (1, null)?.a
);
null?.[f()];
console.log(n);
```

## prints {"mode":"minify"}: code

```
var n=0;function f(){n++;return 1}console.log(null?.[f()],(void 0)?.a.b(f()),(null?.a)?.b,typeof null?.a,(1,null)?.a);null?.[f()];console.log(n);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
var n=0;function f(){return n++,1}console.log(void 0,void 0,void 0,typeof void 0,void 0),console.log(n);
```

## prints {"mode":"copy"}: code

```
var n=0;function f(){n++;return 1}console.log(null?.[f()],(void 0)?.a.b(f()),(null?.a)?.b,typeof null?.a,(1,null)?.a);null?.[f()];console.log(n)
```
