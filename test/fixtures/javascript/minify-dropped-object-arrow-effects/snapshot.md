## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] function[12,20] ([21,22] )[22,23] {[24,25] var[27,30] name[31,35] =[36,37] {[38,39] name[40,45] :[45,46] string[47,54|48,53]="first" }[55,56] ;[56,57] name[59,66] .[66,67] name[67,70] ([70,71] name[71,75] .[75,76] name[76,81] )[81,82] ;[82,83] return[85,91] name[92,96] .[96,97] name[97,102] ;[102,103] }[104,105] ([105,106] )[106,107] )[107,108] ;[108,109] name[110,117] .[117,118] name[118,121] ([121,122] function[122,130] ([131,132] )[132,133] {[134,135] var[137,140] name[141,147] =[148,149] name[150,157] .[157,158] name[158,161] ([161,162] string[162,168|163,167]="init" )[168,169] ;[169,170] name[172,179] .[179,180] name[180,183] ([183,184] string[184,190|185,189]="body" )[190,191] ;[191,192] return[194,200] string[201,206|202,205]="end" ;[206,207] }[208,209] ([209,210] )[210,211] )[211,212] ;[212,213] end=214
```

## parses: tree

```
Program[0,214] sourceType="module"
  body[0]: ExpressionStatement[0,109]
    expression: CallExpression[0,108]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,107]
        callee: FunctionExpression[12,105]
          body: BlockStatement[24,105]
            body[0]: VariableDeclaration[27,57] kind="var"
              declarations: VariableDeclarator[31,56]
                id: Identifier[31,35] name="data"
                init: ObjectExpression[38,56]
                  properties: Property[40,54] kind="init"
                    key: Identifier[40,45] name="value"
                    value: Literal[47,54] value="first" raw="\"first\""
            body[1]: ExpressionStatement[59,83]
              expression: CallExpression[59,82]
                callee: MemberExpression[59,70]
                  object: Identifier[59,66] name="console"
                  property: Identifier[67,70] name="log"
                arguments: MemberExpression[71,81]
                  object: Identifier[71,75] name="data"
                  property: Identifier[76,81] name="value"
            body[2]: ReturnStatement[85,103]
              argument: MemberExpression[92,102]
                object: Identifier[92,96] name="data"
                property: Identifier[97,102] name="value"
  body[1]: ExpressionStatement[110,213]
    expression: CallExpression[110,212]
      callee: MemberExpression[110,121]
        object: Identifier[110,117] name="console"
        property: Identifier[118,121] name="log"
      arguments: CallExpression[122,211]
        callee: FunctionExpression[122,209]
          body: BlockStatement[134,209]
            body[0]: VariableDeclaration[137,170] kind="var"
              declarations: VariableDeclarator[141,169]
                id: Identifier[141,147] name="unused"
                init: CallExpression[150,169]
                  callee: MemberExpression[150,161]
                    object: Identifier[150,157] name="console"
                    property: Identifier[158,161] name="log"
                  arguments: Literal[162,168] value="init" raw="\"init\""
            body[1]: ExpressionStatement[172,192]
              expression: CallExpression[172,191]
                callee: MemberExpression[172,183]
                  object: Identifier[172,179] name="console"
                  property: Identifier[180,183] name="log"
                arguments: Literal[184,190] value="body" raw="\"body\""
            body[2]: ReturnStatement[194,207]
              argument: Literal[201,206] value="end" raw="\"end\""
```

## prints {"mode":"beautify"}: code

```
console.log(
  function () {
    var data = { value: "first" };
    console.log(data.value);
    return data.value;
  }()
);
console.log(
  function () {
    var unused = console.log("init");
    console.log("body");
    return "end";
  }()
);
```

## prints {"mode":"minify"}: code

```
console.log(function(){var data={value:"first"};console.log(data.value);return data.value}());console.log(function(){var unused=console.log("init");console.log("body");return"end"}());
```

## prints {"mode":"minify","compress":{},"mangle":{},"ecma":2020}: code

```
console.log(function(){console.log(`first`);return`first`}()),console.log(function(){console.log(`init`),console.log(`body`);return`end`}());
```

## prints {"mode":"copy"}: code

```
console.log(function () {
	var data = { value: "first" };
	console.log(data.value);
	return data.value;
}());
console.log(function () {
	var unused = console.log("init");
	console.log("body");
	return "end";
}());

```
