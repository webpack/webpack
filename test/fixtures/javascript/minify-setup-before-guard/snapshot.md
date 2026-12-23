## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] name[26,31] =[32,33] name[34,39] .[39,40] name[40,44] ([44,45] )[45,46] ;[46,47] if[49,51] ([52,53] this[53,57] .[57,58] name[58,63] ==/!=/===/!==[64,67] name[68,73] )[73,74] return[75,81] ;[81,82] this[84,88] .[88,89] name[89,94] =[95,96] name[97,102] ;[102,103] if[105,107] ([108,109] name[109,114] )[114,115] name[116,123] .[123,124] name[124,127] ([127,128] string[128,137|129,136]="changed" ,[137,138] name[139,144] )[144,145] ;[145,146] name[148,155] .[155,156] name[156,159] ([159,160] string[160,169|161,168]="updated" )[169,170] ;[170,171] }[172,173] const[174,179] name[180,185] =[186,187] {[188,189] name[190,195] :[195,196] string[197,200|198,199]="a" ,[200,201] name[202,208] }[209,210] ;[210,211] name[212,217] .[217,218] name[218,224] ([224,225] string[225,230|226,229]=" a " )[230,231] ;[231,232] name[233,238] .[238,239] name[239,245] ([245,246] string[246,251|247,250]=" b " )[251,252] ;[252,253] name[254,261] .[261,262] name[262,265] ([265,266] name[266,271] .[271,272] name[272,277] )[277,278] ;[278,279] end=280
```

## parses: tree

```
Program[0,280] sourceType="module"
  body[0]: FunctionDeclaration[0,173]
    id: Identifier[9,15] name="update"
    params: Identifier[16,21] name="value"
    body: BlockStatement[23,173]
      body[0]: ExpressionStatement[26,47]
        expression: AssignmentExpression[26,46] operator="="
          left: Identifier[26,31] name="value"
          right: CallExpression[34,46]
            callee: MemberExpression[34,44]
              object: Identifier[34,39] name="value"
              property: Identifier[40,44] name="trim"
      body[1]: IfStatement[49,82]
        test: BinaryExpression[53,73] operator="==="
          left: MemberExpression[53,63]
            object: ThisExpression[53,57]
            property: Identifier[58,63] name="value"
          right: Identifier[68,73] name="value"
        consequent: ReturnStatement[75,82]
      body[2]: ExpressionStatement[84,103]
        expression: AssignmentExpression[84,102] operator="="
          left: MemberExpression[84,94]
            object: ThisExpression[84,88]
            property: Identifier[89,94] name="value"
          right: Identifier[97,102] name="value"
      body[3]: IfStatement[105,146]
        test: Identifier[109,114] name="value"
        consequent: ExpressionStatement[116,146]
          expression: CallExpression[116,145]
            callee: MemberExpression[116,127]
              object: Identifier[116,123] name="console"
              property: Identifier[124,127] name="log"
            arguments[0]: Literal[128,137] value="changed" raw="\"changed\""
            arguments[1]: Identifier[139,144] name="value"
      body[4]: ExpressionStatement[148,171]
        expression: CallExpression[148,170]
          callee: MemberExpression[148,159]
            object: Identifier[148,155] name="console"
            property: Identifier[156,159] name="log"
          arguments: Literal[160,169] value="updated" raw="\"updated\""
  body[1]: VariableDeclaration[174,211] kind="const"
    declarations: VariableDeclarator[180,210]
      id: Identifier[180,185] name="state"
      init: ObjectExpression[188,210]
        properties[0]: Property[190,200] kind="init"
          key: Identifier[190,195] name="value"
          value: Literal[197,200] value="a" raw="\"a\""
        properties[1]: Property[202,208] shorthand kind="init"
          key: Identifier[202,208] name="update"
          value: Identifier[202,208] name="update"
  body[2]: ExpressionStatement[212,232]
    expression: CallExpression[212,231]
      callee: MemberExpression[212,224]
        object: Identifier[212,217] name="state"
        property: Identifier[218,224] name="update"
      arguments: Literal[225,230] value=" a " raw="\" a \""
  body[3]: ExpressionStatement[233,253]
    expression: CallExpression[233,252]
      callee: MemberExpression[233,245]
        object: Identifier[233,238] name="state"
        property: Identifier[239,245] name="update"
      arguments: Literal[246,251] value=" b " raw="\" b \""
  body[4]: ExpressionStatement[254,279]
    expression: CallExpression[254,278]
      callee: MemberExpression[254,265]
        object: Identifier[254,261] name="console"
        property: Identifier[262,265] name="log"
      arguments: MemberExpression[266,277]
        object: Identifier[266,271] name="state"
        property: Identifier[272,277] name="value"
```

## prints {"mode":"beautify"}: code

```
function update(value) {
  value = value.trim();
  if (this.value === value) return;
  this.value = value;
  if (value) console.log("changed", value);
  console.log("updated");
}
const state = { value: "a", update: update };
state.update(" a ");
state.update(" b ");
console.log(state.value);
```

## prints {"mode":"minify"}: code

```
function update(value){value=value.trim();if(this.value===value)return;this.value=value;if(value)console.log("changed",value);console.log("updated")}const state={value:"a",update:update};state.update(" a ");state.update(" b ");console.log(state.value);
```

## prints {"mode":"minify","compress":true,"mangle":false}: code

```
function update(value){if(value=value.trim(),this.value!==value)this.value=value,value&&console.log("changed",value),console.log("updated")}const state={value:"a",update:update};state.update(" a "),state.update(" b "),console.log(state.value);
```

## prints {"mode":"copy"}: code

```
function update(value) {
	value = value.trim();
	if (this.value === value) return;
	this.value = value;
	if (value) console.log("changed", value);
	console.log("updated");
}
const state = { value: "a", update };
state.update(" a ");
state.update(" b ");
console.log(state.value);

```
