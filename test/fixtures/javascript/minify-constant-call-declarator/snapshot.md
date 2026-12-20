## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,29] ([29,30] )[30,31] {[32,33] return[36,42] num[43,45] ;[45,46] }[48,49] const[51,56] name[57,62] =[63,64] name[65,69] ([69,70] )[70,71] ;[71,72] name[74,81] .[81,82] name[82,85] ([85,86] name[86,91] ,[91,92] name[93,98] *[99,100] num[101,102] )[102,103] ;[103,104] }[105,106] )[106,107] ([107,108] )[108,109] ;[109,110] ([111,112] function[112,120] ([121,122] )[122,123] {[124,125] const[127,132] name[133,139] =[140,141] ([142,143] )[143,144] =>[145,147] string[148,153|149,152]="tmp" ;[153,154] const[156,161] name[162,167] =[168,169] `[170,171] template[171,171] ${[171,173] name[173,179] ([179,180] )[180,181] }[181,182] template[182,184] `[184,185] ,[185,186] name[189,195] =[196,197] `[198,199] template[199,199] ${[199,201] name[201,207] ([207,208] )[208,209] }[209,210] template[210,212] `[212,213] ;[213,214] name[216,223] .[223,224] name[224,227] ([227,228] name[228,233] ,[233,234] name[235,241] )[241,242] ;[242,243] }[244,245] )[245,246] ([246,247] )[247,248] ;[248,249] end=250
```

## parses: tree

```
Program[0,250] sourceType="module"
  body[0]: ExpressionStatement[0,110]
    expression: CallExpression[0,109]
      callee: FunctionExpression[1,106]
        body: BlockStatement[13,106]
          body[0]: FunctionDeclaration[16,49]
            id: Identifier[25,29] name="size"
            body: BlockStatement[32,49]
              body: ReturnStatement[36,46]
                argument: Literal[43,45] value=12 raw="12"
          body[1]: VariableDeclaration[51,72] kind="const"
            declarations: VariableDeclarator[57,71]
              id: Identifier[57,62] name="width"
              init: CallExpression[65,71]
                callee: Identifier[65,69] name="size"
          body[2]: ExpressionStatement[74,104]
            expression: CallExpression[74,103]
              callee: MemberExpression[74,85]
                object: Identifier[74,81] name="console"
                property: Identifier[82,85] name="log"
              arguments[0]: Identifier[86,91] name="width"
              arguments[1]: BinaryExpression[93,102] operator="*"
                left: Identifier[93,98] name="width"
                right: Literal[101,102] value=2 raw="2"
  body[1]: ExpressionStatement[111,249]
    expression: CallExpression[111,248]
      callee: FunctionExpression[112,245]
        body: BlockStatement[124,245]
          body[0]: VariableDeclaration[127,154] kind="const"
            declarations: VariableDeclarator[133,153]
              id: Identifier[133,139] name="prefix"
              init: ArrowFunctionExpression[142,153] expression
                body: Literal[148,153] value="tmp" raw="\"tmp\""
          body[1]: VariableDeclaration[156,214] kind="const"
            declarations[0]: VariableDeclarator[162,185]
              id: Identifier[162,167] name="first"
              init: TemplateLiteral[170,185]
                quasis[0]: TemplateElement[171,171] value={"raw":"","cooked":""}
                quasis[1]: TemplateElement[182,184] value={"raw":"-a","cooked":"-a"} tail
                expressions: CallExpression[173,181]
                  callee: Identifier[173,179] name="prefix"
            declarations[1]: VariableDeclarator[189,213]
              id: Identifier[189,195] name="second"
              init: TemplateLiteral[198,213]
                quasis[0]: TemplateElement[199,199] value={"raw":"","cooked":""}
                quasis[1]: TemplateElement[210,212] value={"raw":"-b","cooked":"-b"} tail
                expressions: CallExpression[201,209]
                  callee: Identifier[201,207] name="prefix"
          body[2]: ExpressionStatement[216,243]
            expression: CallExpression[216,242]
              callee: MemberExpression[216,227]
                object: Identifier[216,223] name="console"
                property: Identifier[224,227] name="log"
              arguments[0]: Identifier[228,233] name="first"
              arguments[1]: Identifier[235,241] name="second"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function size() {
      return 12;
    }
    const width = size();
    console.log(width, width * 2);
  }
)();
(
  function () {
    const prefix = () => "tmp";
    const first = `${prefix()}-a`, second = `${prefix()}-b`;
    console.log(first, second);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function size(){return 12}const width=size();console.log(width,width*2)})();(function(){const prefix=()=>"tmp";const first=`${prefix()}-a`,second=`${prefix()}-b`;console.log(first,second)})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(12,24),console.log("tmp-a","tmp-b");
```

## prints {"mode":"copy"}: code

```
(function () {
	function size() {
		return 12;
	}
	const width = size();
	console.log(width, width * 2);
})();
(function () {
	const prefix = () => "tmp";
	const first = `${prefix()}-a`,
		second = `${prefix()}-b`;
	console.log(first, second);
})();

```
