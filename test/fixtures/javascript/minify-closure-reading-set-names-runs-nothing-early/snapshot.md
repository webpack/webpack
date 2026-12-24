## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] )[20,21] {[22,23] const[25,30] name[31,38] =[39,40] name[41,46] .[46,47] name[47,50] ([50,51] ([51,52] name[52,56] )[56,57] =>[58,60] name[61,65] *[66,67] num[68,69] )[69,70] ;[70,71] const[73,78] name[79,84] =[85,86] string[87,94|88,93]="Total" ;[94,95] function[97,105] name[106,114] ([114,115] )[115,116] {[117,118] return[121,127] name[128,133] +/-[134,135] string[136,140|137,139]=": " +/-[141,142] name[143,150] .[150,151] name[151,155] ([155,156] )[156,157] ;[157,158] }[160,161] return[163,169] name[170,178] ;[178,179] }[180,181] end=182
```

## parses: tree

```
Program[0,182] sourceType="module"
  body: FunctionDeclaration[0,181]
    id: Identifier[9,14] name="build"
    params: Identifier[15,20] name="items"
    body: BlockStatement[22,181]
      body[0]: VariableDeclaration[25,71] kind="const"
        declarations: VariableDeclarator[31,70]
          id: Identifier[31,38] name="doubled"
          init: CallExpression[41,70]
            callee: MemberExpression[41,50]
              object: Identifier[41,46] name="items"
              property: Identifier[47,50] name="map"
            arguments: ArrowFunctionExpression[51,69] expression
              params: Identifier[52,56] name="item"
              body: BinaryExpression[61,69] operator="*"
                left: Identifier[61,65] name="item"
                right: Literal[68,69] value=2 raw="2"
      body[1]: VariableDeclaration[73,95] kind="const"
        declarations: VariableDeclarator[79,94]
          id: Identifier[79,84] name="label"
          init: Literal[87,94] value="Total" raw="\"Total\""
      body[2]: FunctionDeclaration[97,161]
        id: Identifier[106,114] name="describe"
        body: BlockStatement[117,161]
          body: ReturnStatement[121,158]
            argument: BinaryExpression[128,157] operator="+"
              left: BinaryExpression[128,140] operator="+"
                left: Identifier[128,133] name="label"
                right: Literal[136,140] value=": " raw="\": \""
              right: CallExpression[143,157]
                callee: MemberExpression[143,155]
                  object: Identifier[143,150] name="doubled"
                  property: Identifier[151,155] name="join"
      body[3]: ReturnStatement[163,179]
        argument: Identifier[170,178] name="describe"
```

## prints {"mode":"beautify"}: code

```
function build(items) {
  const doubled = items.map((item) => item * 2);
  const label = "Total";
  function describe() {
    return label + ": " + doubled.join();
  }
  return describe;
}
```

## prints {"mode":"minify"}: code

```
function build(items){const doubled=items.map(item=>item*2);const label="Total";function describe(){return label+": "+doubled.join()}return describe}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function build(items){let doubled=items.map(item=>item*2);return function(){return"Total: "+doubled.join()}}
```

## prints {"mode":"copy"}: code

```
function build(items) {
	const doubled = items.map((item) => item * 2);
	const label = "Total";
	function describe() {
		return label + ": " + doubled.join();
	}
	return describe;
}

```
