## tokenizes: tokens

```
`[0,1] template[1,25] ${[25,27] ([27,28] )[28,29] =>[30,32] {[33,34] name[34,35] }[35,36] }[36,37] template[37,40] ${[40,42] ([42,43] )[43,44] =>[45,47] {[48,49] name[49,50] }[50,51] }[51,52] template[52,56] ${[56,58] ([58,59] )[59,60] =>[61,63] {[64,65] name[65,66] }[66,67] }[67,68] template[68,73] ${[73,75] ([75,76] )[76,77] =>[78,80] {[81,82] name[82,83] }[83,84] }[84,85] template[85,91] ${[91,93] ([93,94] )[94,95] =>[96,98] {[99,100] name[100,101] }[101,102] }[102,103] template[103,110] ${[110,112] ([112,113] )[113,114] =>[115,117] {[118,119] name[119,120] }[120,121] }[121,122] template[122,130] ${[130,132] ([132,133] )[133,134] =>[135,137] {[138,139] name[139,140] }[140,141] }[141,142] template[142,151] ${[151,153] ([153,154] )[154,155] =>[156,158] {[159,160] name[160,161] }[161,162] }[162,163] template[163,173] ${[173,175] ([175,176] )[176,177] =>[178,180] {[181,182] name[182,183] }[183,184] }[184,185] template[185,194] ${[194,196] ([196,197] )[197,198] =>[199,201] {[202,203] name[203,204] }[204,205] }[205,206] template[206,209] ${[209,211] ([211,212] )[212,213] =>[214,216] {[217,218] name[218,219] }[219,220] }[220,221] template[221,222] `[222,223] end=224
```

## parses: tree

```
Program[0,224] sourceType="module"
  body: ExpressionStatement[0,223]
    expression: TemplateLiteral[0,223]
      quasis[0]: TemplateElement[1,25] value={"raw":"\nMixed tabs and spaces:\n","cooked":"\nMixed tabs and spaces:\n"}
      quasis[1]: TemplateElement[37,40] value={"raw":"\n \t","cooked":"\n \t"}
      quasis[2]: TemplateElement[52,56] value={"raw":"\n  \t","cooked":"\n  \t"}
      quasis[3]: TemplateElement[68,73] value={"raw":"\n   \t","cooked":"\n   \t"}
      quasis[4]: TemplateElement[85,91] value={"raw":"\n    \t","cooked":"\n    \t"}
      quasis[5]: TemplateElement[103,110] value={"raw":"\n     \t","cooked":"\n     \t"}
      quasis[6]: TemplateElement[122,130] value={"raw":"\n      \t","cooked":"\n      \t"}
      quasis[7]: TemplateElement[142,151] value={"raw":"\n       \t","cooked":"\n       \t"}
      quasis[8]: TemplateElement[163,173] value={"raw":"\n        \t","cooked":"\n        \t"}
      quasis[9]: TemplateElement[185,194] value={"raw":"\n\nTabs:\n\t","cooked":"\n\nTabs:\n\t"}
      quasis[10]: TemplateElement[206,209] value={"raw":"\n\t\t","cooked":"\n\t\t"}
      quasis[11]: TemplateElement[221,222] value={"raw":"\n","cooked":"\n"} tail
      expressions[0]: ArrowFunctionExpression[27,36]
        body: BlockStatement[33,36]
          body: ExpressionStatement[34,35]
            expression: Identifier[34,35] name="a"
      expressions[1]: ArrowFunctionExpression[42,51]
        body: BlockStatement[48,51]
          body: ExpressionStatement[49,50]
            expression: Identifier[49,50] name="a"
      expressions[2]: ArrowFunctionExpression[58,67]
        body: BlockStatement[64,67]
          body: ExpressionStatement[65,66]
            expression: Identifier[65,66] name="a"
      expressions[3]: ArrowFunctionExpression[75,84]
        body: BlockStatement[81,84]
          body: ExpressionStatement[82,83]
            expression: Identifier[82,83] name="a"
      expressions[4]: ArrowFunctionExpression[93,102]
        body: BlockStatement[99,102]
          body: ExpressionStatement[100,101]
            expression: Identifier[100,101] name="a"
      expressions[5]: ArrowFunctionExpression[112,121]
        body: BlockStatement[118,121]
          body: ExpressionStatement[119,120]
            expression: Identifier[119,120] name="a"
      expressions[6]: ArrowFunctionExpression[132,141]
        body: BlockStatement[138,141]
          body: ExpressionStatement[139,140]
            expression: Identifier[139,140] name="a"
      expressions[7]: ArrowFunctionExpression[153,162]
        body: BlockStatement[159,162]
          body: ExpressionStatement[160,161]
            expression: Identifier[160,161] name="a"
      expressions[8]: ArrowFunctionExpression[175,184]
        body: BlockStatement[181,184]
          body: ExpressionStatement[182,183]
            expression: Identifier[182,183] name="a"
      expressions[9]: ArrowFunctionExpression[196,205]
        body: BlockStatement[202,205]
          body: ExpressionStatement[203,204]
            expression: Identifier[203,204] name="a"
      expressions[10]: ArrowFunctionExpression[211,220]
        body: BlockStatement[217,220]
          body: ExpressionStatement[218,219]
            expression: Identifier[218,219] name="a"
```

## prints {"mode":"beautify"}: code

```
`\nMixed tabs and spaces:\n${() => {
  a;
}}\n \t${() => {
  a;
}}\n  \t${() => {
  a;
}}\n   \t${() => {
  a;
}}\n    \t${() => {
  a;
}}\n     \t${() => {
  a;
}}\n      \t${() => {
  a;
}}\n       \t${() => {
  a;
}}\n        \t${() => {
  a;
}}\n\nTabs:\n\t${() => {
  a;
}}\n\t\t${() => {
  a;
}}\n`;
```

## prints {"mode":"minify"}: code

```
`\nMixed tabs and spaces:\n${()=>{a}}\n \t${()=>{a}}\n  \t${()=>{a}}\n   \t${()=>{a}}\n    \t${()=>{a}}\n     \t${()=>{a}}\n      \t${()=>{a}}\n       \t${()=>{a}}\n        \t${()=>{a}}\n\nTabs:\n\t${()=>{a}}\n\t\t${()=>{a}}\n`;
```

## prints {"mode":"copy"}: code

```
`
Mixed tabs and spaces:
${() => {a}}
 	${() => {a}}
  	${() => {a}}
   	${() => {a}}
    	${() => {a}}
     	${() => {a}}
      	${() => {a}}
       	${() => {a}}
        	${() => {a}}

Tabs:
	${() => {a}}
		${() => {a}}
`

```
