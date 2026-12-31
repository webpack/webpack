## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,18] )[18,19] {[20,21] switch[23,29] ([30,31] name[31,35] )[35,36] {[37,38] case[41,45] null[46,50] :[50,51] return[55,61] string[62,68|63,67]="none" ;[68,69] default[72,79] :[79,80] if[84,86] ([87,88] name[88,92] )[92,93] return[94,100] string[101,108|102,107]="outer" ;[108,109] else[113,117] {[118,119] name[124,127] name[128,133] =[134,135] name[136,142] ([142,143] name[143,147] )[147,148] ;[148,149] name[154,161] .[161,162] name[162,165] ([165,166] name[166,171] ,[171,172] name[173,178] )[178,179] ;[179,180] return[185,191] name[192,197] ;[197,198] }[202,203] }[205,206] }[207,208] name[209,216] .[216,217] name[217,220] ([220,221] name[221,225] ([225,226] true[226,230] )[230,231] ,[231,232] name[233,237] ([237,238] false[238,243] )[243,244] )[244,245] ;[245,246] end=247
```

## parses: tree

```
Program[0,247] sourceType="module"
  body[0]: FunctionDeclaration[0,208]
    id: Identifier[9,13] name="read"
    params: Identifier[14,18] name="flag"
    body: BlockStatement[20,208]
      body: SwitchStatement[23,206]
        discriminant: Identifier[31,35] name="flag"
        cases[0]: SwitchCase[41,69]
          test: Literal[46,50] raw="null"
          consequent: ReturnStatement[55,69]
            argument: Literal[62,68] value="none" raw="\"none\""
        cases[1]: SwitchCase[72,203]
          consequent: IfStatement[84,203]
            test: Identifier[88,92] name="flag"
            consequent: ReturnStatement[94,109]
              argument: Literal[101,108] value="outer" raw="\"outer\""
            alternate: BlockStatement[118,203]
              body[0]: VariableDeclaration[124,149] kind="let"
                declarations: VariableDeclarator[128,148]
                  id: Identifier[128,133] name="value"
                  init: CallExpression[136,148]
                    callee: Identifier[136,142] name="String"
                    arguments: Identifier[143,147] name="flag"
              body[1]: ExpressionStatement[154,180]
                expression: CallExpression[154,179]
                  callee: MemberExpression[154,165]
                    object: Identifier[154,161] name="console"
                    property: Identifier[162,165] name="log"
                  arguments[0]: Identifier[166,171] name="value"
                  arguments[1]: Identifier[173,178] name="value"
              body[2]: ReturnStatement[185,198]
                argument: Identifier[192,197] name="value"
  body[1]: ExpressionStatement[209,246]
    expression: CallExpression[209,245]
      callee: MemberExpression[209,220]
        object: Identifier[209,216] name="console"
        property: Identifier[217,220] name="log"
      arguments[0]: CallExpression[221,231]
        callee: Identifier[221,225] name="read"
        arguments: Literal[226,230] value=true raw="true"
      arguments[1]: CallExpression[233,244]
        callee: Identifier[233,237] name="read"
        arguments: Literal[238,243] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function read(flag) {
  switch (flag) {
    case null:
      return "none";
    default:
      if (flag) return "outer"; else {
        let value = String(flag);
        console.log(value, value);
        return value;
      }
  }
}
console.log(read(true), read(false));
```

## prints {"mode":"minify"}: code

```
function read(flag){switch(flag){case null:return"none";default:if(flag)return"outer";else{let value=String(flag);console.log(value,value);return value}}}console.log(read(true),read(false));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function read(flag){if(flag===null)return"none";if(flag)return"outer";{let value=String(flag);return console.log(value,value),value}}console.log(read(!0),read(!1));
```

## prints {"mode":"copy"}: code

```
function read(flag) {
	switch (flag) {
		case null:
			return "none";
		default:
			if (flag) return "outer";
			else {
				let value = String(flag);
				console.log(value, value);
				return value;
			}
	}
}
console.log(read(true), read(false));

```
