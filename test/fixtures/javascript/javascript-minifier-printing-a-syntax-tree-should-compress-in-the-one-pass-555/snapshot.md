## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] ([6,7] !/~[7,8] num[8,9] ?[9,10] name[10,11] :[11,12] num[12,13] )[13,14] ([14,15] )[15,16] ,[16,17] ([17,18] !/~[18,19] num[19,20] ?[20,21] num[21,22] :[22,23] name[23,24] )[24,25] `[25,26] template[26,26] `[26,27] ,[27,28] new[28,31] ([31,32] !/~[32,33] num[33,34] ?[34,35] name[35,36] :[36,37] num[37,38] )[38,39] ,[39,40] name[40,41] =[41,42] new[42,45] ([45,46] !/~[46,47] num[47,48] ?[48,49] name[49,50] .[50,51] name[51,52] :[52,53] num[53,54] )[54,55] ([55,56] num[56,57] )[57,58] ,[58,59] name[59,60] =[60,61] new[61,64] ([64,65] !/~[65,66] num[66,67] ?[67,68] name[68,69] ([69,70] )[70,71] :[71,72] num[72,73] )[73,74] ,[74,75] ([75,76] !/~[76,77] num[77,78] ?[78,79] name[79,83] :[83,84] num[84,85] )[85,86] ([86,87] string[87,90|88,89]="x" )[90,91] end=91
```

## parses: tree

```
Program[0,91] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExpressionStatement[6,91]
    expression: SequenceExpression[6,91]
      expressions[0]: CallExpression[6,16]
        callee: ConditionalExpression[7,13]
          test: UnaryExpression[7,9] prefix operator="!"
            argument: Literal[8,9] value=0 raw="0"
          consequent: Identifier[10,11] name="a"
          alternate: Literal[12,13] value=0 raw="0"
      expressions[1]: TaggedTemplateExpression[17,27]
        tag: ConditionalExpression[18,24]
          test: UnaryExpression[18,20] prefix operator="!"
            argument: Literal[19,20] value=1 raw="1"
          consequent: Literal[21,22] value=0 raw="0"
          alternate: Identifier[23,24] name="a"
        quasi: TemplateLiteral[25,27]
          quasis: TemplateElement[26,26] value={"raw":"","cooked":""} tail
      expressions[2]: NewExpression[28,39]
        callee: ConditionalExpression[32,38]
          test: UnaryExpression[32,34] prefix operator="!"
            argument: Literal[33,34] value=0 raw="0"
          consequent: Identifier[35,36] name="a"
          alternate: Literal[37,38] value=0 raw="0"
      expressions[3]: AssignmentExpression[40,58] operator="="
        left: Identifier[40,41] name="x"
        right: NewExpression[42,58]
          callee: ConditionalExpression[46,54]
            test: UnaryExpression[46,48] prefix operator="!"
              argument: Literal[47,48] value=0 raw="0"
            consequent: MemberExpression[49,52]
              object: Identifier[49,50] name="a"
              property: Identifier[51,52] name="b"
            alternate: Literal[53,54] value=0 raw="0"
          arguments: Literal[56,57] value=1 raw="1"
      expressions[4]: AssignmentExpression[59,74] operator="="
        left: Identifier[59,60] name="x"
        right: NewExpression[61,74]
          callee: ConditionalExpression[65,73]
            test: UnaryExpression[65,67] prefix operator="!"
              argument: Literal[66,67] value=0 raw="0"
            consequent: CallExpression[68,71]
              callee: Identifier[68,69] name="a"
            alternate: Literal[72,73] value=0 raw="0"
      expressions[5]: CallExpression[75,91]
        callee: ConditionalExpression[76,85]
          test: UnaryExpression[76,78] prefix operator="!"
            argument: Literal[77,78] value=0 raw="0"
          consequent: Identifier[79,83] name="eval"
          alternate: Literal[84,85] value=0 raw="0"
        arguments: Literal[87,90] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
var a;
(!0 ? a : 0)(),
(!1 ? 0 : a)``,
new (!0 ? a : 0)(),
x = new (!0 ? a.b : 0)(1),
x = new (!0 ? a() : 0)(),
(!0 ? eval : 0)("x");
```

## prints {"mode":"minify"}: code

```
var a;(!0?a:0)(),(!1?0:a)``,new(!0?a:0),x=new(!0?a.b:0)(1),x=new(!0?a():0),(!0?eval:0)("x");
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
var a;a(),a``,new a,x=new a.b(1),x=new(a()),(0,eval)("x");
```

## prints {"mode":"copy"}: code

```
var a;(!0?a:0)(),(!1?0:a)``,new(!0?a:0),x=new(!0?a.b:0)(1),x=new(!0?a():0),(!0?eval:0)("x")
```
