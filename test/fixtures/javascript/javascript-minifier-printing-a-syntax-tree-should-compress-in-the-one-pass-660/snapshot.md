## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,15] ,[15,16] name[16,24] )[24,25] {[25,26] name[26,27] =[27,28] [[28,29] name[29,33] .[33,34] name[34,37] ([37,38] +/-[38,39] num[39,40] )[40,41] ,[41,42] name[42,50] ([50,51] string[51,54|52,53]="1" )[54,55] ][55,56] }[56,57] name[57,58] =[58,59] [[59,60] name[60,64] ?.[64,66] name[66,69] ([69,70] +/-[70,71] num[71,72] )[72,73] ,[73,74] name[74,78] .[78,79] name[79,82] ?.[82,84] ([84,85] +/-[85,86] num[86,87] )[87,88] ,[88,89] name[89,93] .[93,94] name[94,97] ([97,98] ...[98,101] [[101,102] name[102,103] ][103,104] )[104,105] ,[105,106] name[106,110] .[110,111] name[111,114] ([114,115] comment[115,123|117,121|115,117]/* num[123,124] )[124,125] ][125,126] end=126
```

## parses: tree

```
Program[0,126] sourceType="module"
  body[0]: FunctionDeclaration[0,57]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,15] name="Math"
    params[1]: Identifier[16,24] name="parseInt"
    body: BlockStatement[25,57]
      body: ExpressionStatement[26,56]
        expression: AssignmentExpression[26,56] operator="="
          left: Identifier[26,27] name="x"
          right: ArrayExpression[28,56]
            elements[0]: CallExpression[29,41]
              callee: MemberExpression[29,37]
                object: Identifier[29,33] name="Math"
                property: Identifier[34,37] name="abs"
              arguments: UnaryExpression[38,40] prefix operator="-"
                argument: Literal[39,40] value=1 raw="1"
            elements[1]: CallExpression[42,55]
              callee: Identifier[42,50] name="parseInt"
              arguments: Literal[51,54] value="1" raw="\"1\""
  body[1]: ExpressionStatement[57,126]
    expression: AssignmentExpression[57,126] operator="="
      left: Identifier[57,58] name="x"
      right: ArrayExpression[59,126]
        elements[0]: ChainExpression[60,73]
          expression: CallExpression[60,73]
            callee: MemberExpression[60,69] optional
              object: Identifier[60,64] name="Math"
              property: Identifier[66,69] name="abs"
            arguments: UnaryExpression[70,72] prefix operator="-"
              argument: Literal[71,72] value=1 raw="1"
        elements[1]: ChainExpression[74,88]
          expression: CallExpression[74,88] optional
            callee: MemberExpression[74,82]
              object: Identifier[74,78] name="Math"
              property: Identifier[79,82] name="abs"
            arguments: UnaryExpression[85,87] prefix operator="-"
              argument: Literal[86,87] value=1 raw="1"
        elements[2]: CallExpression[89,105]
          callee: MemberExpression[89,97]
            object: Identifier[89,93] name="Math"
            property: Identifier[94,97] name="abs"
          arguments: SpreadElement[98,104]
            argument: ArrayExpression[101,104]
              elements: Identifier[102,103] name="g"
        elements[3]: CallExpression[106,125]
          callee: MemberExpression[106,114]
            object: Identifier[106,110] name="Math"
            property: Identifier[111,114] name="abs"
          arguments: Literal[123,124] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(Math, parseInt) {
  x = [Math.abs(-1), parseInt("1")];
}
x = [Math?.abs(-1), Math.abs?.(-1), Math.abs(...[g]), Math.abs(1)];
```

## prints {"mode":"minify"}: code

```
function f(Math,parseInt){x=[Math.abs(-1),parseInt("1")]}x=[Math?.abs(-1),Math.abs?.(-1),Math.abs(...[g]),Math.abs(1)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a,t){x=[a.abs(-1),t("1")]}x=[Math?.abs(-1),Math.abs?.(-1),Math.abs(g),Math.abs(/*! c */1)];
```

## prints {"mode":"copy"}: code

```
function f(Math,parseInt){x=[Math.abs(-1),parseInt("1")]}x=[Math?.abs(-1),Math.abs?.(-1),Math.abs(...[g]),Math.abs(/*! c */1)]
```
