## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] return[16,22] name[23,27] ;[27,28] function[30,38] name[39,43] ([43,44] name[44,49] )[49,50] {[51,52] var[55,58] name[59,67] =[68,69] name[70,75] .[75,76] name[76,81] ;[81,82] if[85,87] ([88,89] name[89,97] )[97,98] return[99,105] name[106,114] ;[114,115] return[118,124] name[125,130] ;[130,131] }[133,134] function[136,144] name[145,149] ([149,150] name[150,155] ,[155,156] name[157,162] )[162,163] {[164,165] while[168,173] ([174,175] name[175,180] ++/--[180,182] )[182,183] name[184,191] .[191,192] name[192,195] ([195,196] name[196,200] ([200,201] name[201,206] )[206,207] )[207,208] ;[208,209] }[211,212] }[213,214] )[214,215] ([215,216] {[216,217] name[218,221] name[222,227] ([227,228] )[228,229] {[230,231] name[232,239] .[239,240] name[240,243] ([243,244] string[244,250|245,249]="read" )[250,251] ;[251,252] return[253,259] string[260,267|261,266]="label" ;[267,268] }[269,270] }[271,272] ,[272,273] num[274,275] )[275,276] ;[276,277] end=278
```

## parses: tree

```
Program[0,278] sourceType="module"
  body: ExpressionStatement[0,277]
    expression: CallExpression[0,276]
      callee: FunctionExpression[1,214]
        body: BlockStatement[13,214]
          body[0]: ReturnStatement[16,28]
            argument: Identifier[23,27] name="show"
          body[1]: FunctionDeclaration[30,134]
            id: Identifier[39,43] name="pick"
            params: Identifier[44,49] name="value"
            body: BlockStatement[51,134]
              body[0]: VariableDeclaration[55,82] kind="var"
                declarations: VariableDeclarator[59,81]
                  id: Identifier[59,67] name="property"
                  init: MemberExpression[70,81]
                    object: Identifier[70,75] name="value"
                    property: Identifier[76,81] name="label"
              body[1]: IfStatement[85,115]
                test: Identifier[89,97] name="property"
                consequent: ReturnStatement[99,115]
                  argument: Identifier[106,114] name="property"
              body[2]: ReturnStatement[118,131]
                argument: Identifier[125,130] name="value"
          body[2]: FunctionDeclaration[136,212]
            id: Identifier[145,149] name="show"
            params[0]: Identifier[150,155] name="input"
            params[1]: Identifier[157,162] name="count"
            body: BlockStatement[164,212]
              body: WhileStatement[168,209]
                test: UpdateExpression[175,182] operator="--"
                  argument: Identifier[175,180] name="count"
                body: ExpressionStatement[184,209]
                  expression: CallExpression[184,208]
                    callee: MemberExpression[184,195]
                      object: Identifier[184,191] name="console"
                      property: Identifier[192,195] name="log"
                    arguments: CallExpression[196,207]
                      callee: Identifier[196,200] name="pick"
                      arguments: Identifier[201,206] name="input"
      arguments[0]: ObjectExpression[216,272]
        properties: Property[218,270] kind="get"
          key: Identifier[222,227] name="label"
          value: FunctionExpression[227,270]
            body: BlockStatement[230,270]
              body[0]: ExpressionStatement[232,252]
                expression: CallExpression[232,251]
                  callee: MemberExpression[232,243]
                    object: Identifier[232,239] name="console"
                    property: Identifier[240,243] name="log"
                  arguments: Literal[244,250] value="read" raw="\"read\""
              body[1]: ReturnStatement[253,268]
                argument: Literal[260,267] value="label" raw="\"label\""
      arguments[1]: Literal[274,275] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    return show;
    function pick(value) {
      var property = value.label;
      if (property) return property;
      return value;
    }
    function show(input, count) {
      while (count--) console.log(pick(input));
    }
  }
)(
  {
    get label() {
      console.log("read");
      return "label";
    },
  },
  2
);
```

## prints {"mode":"minify"}: code

```
(function(){return show;function pick(value){var property=value.label;if(property)return property;return value}function show(input,count){while(count--)console.log(pick(input))}})({get label(){console.log("read");return"label"}},2);
```

## prints {"mode":"copy"}: code

```
(function () {
	return show;
	function pick(value) {
		var property = value.label;
		if (property) return property;
		return value;
	}
	function show(input, count) {
		while (count--) console.log(pick(input));
	}
})({ get label() { console.log("read"); return "label"; } }, 2);

```
