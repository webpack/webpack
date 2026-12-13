## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] var[26,29] name[30,34] ,[34,35] name[36,40] =[41,42] name[43,48] </>/<=/>=[49,50] num[51,52] ?[53,54] string[55,58|56,57]="-" :[59,60] string[61,63|62,62]="" ;[63,64] name[66,70] =[71,72] name[73,77] .[77,78] name[78,81] ([81,82] name[82,87] )[87,88] .[88,89] name[89,96] ([96,97] num[97,98] )[98,99] ;[99,100] var[102,105] name[106,111] =[112,113] ([114,115] name[115,119] _=[120,122] string[123,125|124,124]="" )[125,126] .[126,127] name[127,132] ([132,133] string[133,136|134,135]="." )[136,137] ;[137,138] return[140,146] name[147,151] +/-[152,153] name[154,159] [[159,160] num[160,161] ][161,162] ;[162,163] }[164,165] const[166,171] name[172,177] =[178,179] {[180,181] name[183,190] ([190,191] )[191,192] {[193,194] name[197,204] .[204,205] name[205,208] ([208,209] string[209,217|210,216]="coerce" )[217,218] ;[218,219] return[222,228] +/-[229,230] num[230,231] ;[231,232] }[234,235] }[236,237] ;[237,238] name[239,246] .[246,247] name[247,250] ([250,251] name[251,257] ([257,258] name[258,263] )[263,264] ,[264,265] name[266,272] ([272,273] num[273,274] )[274,275] )[275,276] ;[276,277] end=278
```

## parses: tree

```
Program[0,278] sourceType="module"
  body[0]: FunctionDeclaration[0,165]
    id: Identifier[9,15] name="format"
    params: Identifier[16,21] name="input"
    body: BlockStatement[23,165]
      body[0]: VariableDeclaration[26,64] kind="var"
        declarations[0]: VariableDeclarator[30,34]
          id: Identifier[30,34] name="text"
        declarations[1]: VariableDeclarator[36,63]
          id: Identifier[36,40] name="sign"
          init: ConditionalExpression[43,63]
            test: BinaryExpression[43,52] operator="<"
              left: Identifier[43,48] name="input"
              right: Literal[51,52] value=0 raw="0"
            consequent: Literal[55,58] value="-" raw="\"-\""
            alternate: Literal[61,63] raw="\"\""
      body[1]: ExpressionStatement[66,100]
        expression: AssignmentExpression[66,99] operator="="
          left: Identifier[66,70] name="text"
          right: CallExpression[73,99]
            callee: MemberExpression[73,96]
              object: CallExpression[73,88]
                callee: MemberExpression[73,81]
                  object: Identifier[73,77] name="Math"
                  property: Identifier[78,81] name="abs"
                arguments: Identifier[82,87] name="input"
              property: Identifier[89,96] name="toFixed"
            arguments: Literal[97,98] value=2 raw="2"
      body[2]: VariableDeclaration[102,138] kind="var"
        declarations: VariableDeclarator[106,137]
          id: Identifier[106,111] name="parts"
          init: CallExpression[114,137]
            callee: MemberExpression[114,132]
              object: AssignmentExpression[115,125] operator="+="
                left: Identifier[115,119] name="text"
                right: Literal[123,125] raw="\"\""
              property: Identifier[127,132] name="split"
            arguments: Literal[133,136] value="." raw="\".\""
      body[3]: ReturnStatement[140,163]
        argument: BinaryExpression[147,162] operator="+"
          left: Identifier[147,151] name="sign"
          right: MemberExpression[154,162] computed
            object: Identifier[154,159] name="parts"
            property: Literal[160,161] value=0 raw="0"
  body[1]: VariableDeclaration[166,238] kind="const"
    declarations: VariableDeclarator[172,237]
      id: Identifier[172,177] name="input"
      init: ObjectExpression[180,237]
        properties: Property[183,235] method kind="init"
          key: Identifier[183,190] name="valueOf"
          value: FunctionExpression[190,235]
            body: BlockStatement[193,235]
              body[0]: ExpressionStatement[197,219]
                expression: CallExpression[197,218]
                  callee: MemberExpression[197,208]
                    object: Identifier[197,204] name="console"
                    property: Identifier[205,208] name="log"
                  arguments: Literal[209,217] value="coerce" raw="\"coerce\""
              body[1]: ReturnStatement[222,232]
                argument: UnaryExpression[229,231] prefix operator="-"
                  argument: Literal[230,231] value=2 raw="2"
  body[2]: ExpressionStatement[239,277]
    expression: CallExpression[239,276]
      callee: MemberExpression[239,250]
        object: Identifier[239,246] name="console"
        property: Identifier[247,250] name="log"
      arguments[0]: CallExpression[251,264]
        callee: Identifier[251,257] name="format"
        arguments: Identifier[258,263] name="input"
      arguments[1]: CallExpression[266,275]
        callee: Identifier[266,272] name="format"
        arguments: Literal[273,274] value=7 raw="7"
```

## prints {"mode":"beautify"}: code

```
function format(input) {
  var text, sign = input < 0 ? "-" : "";
  text = Math.abs(input).toFixed(2);
  var parts = (text += "").split(".");
  return sign + parts[0];
}
const input =
  {
    valueOf() {
      console.log("coerce");
      return -2;
    }
  };
console.log(format(input), format(7));
```

## prints {"mode":"minify"}: code

```
function format(input){var text,sign=input<0?"-":"";text=Math.abs(input).toFixed(2);var parts=(text+="").split(".");return sign+parts[0]}const input={valueOf(){console.log("coerce");return-2}};console.log(format(input),format(7));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function format(input){return(input<0?"-":"")+(Math.abs(input).toFixed(2)+"").split(".")[0]}console.log(format({valueOf:()=>(console.log("coerce"),-2)}),format(7));
```

## prints {"mode":"copy"}: code

```
function format(input) {
	var text, sign = input < 0 ? "-" : "";
	text = Math.abs(input).toFixed(2);
	var parts = (text += "").split(".");
	return sign + parts[0];
}
const input = {
	valueOf() {
		console.log("coerce");
		return -2;
	}
};
console.log(format(input), format(7));

```
