## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] name[15,22] .[22,23] name[23,26] .[26,27] name[27,31] ([31,32] name[32,39] )[39,40] ;[40,41] name[42,45] name[46,55] =[56,57] false[58,63] ;[63,64] name[65,71] .[71,72] name[72,86] ([86,87] name[87,94] ,[94,95] string[96,101|97,100]="log" ,[101,102] {[103,104] name[106,109] :[109,110] function[111,119] name[120,127] ([127,128] )[128,129] {[130,131] if[134,136] ([137,138] !/~[138,139] name[139,148] &&[149,151] name[152,159] .[159,160] name[160,166] )[166,167] {[168,169] name[173,182] =[183,184] true[185,189] ;[189,190] name[194,201] .[201,202] name[202,208] ([208,209] num[209,210] )[210,211] ;[211,212] }[215,216] return[219,225] name[226,232] ;[232,233] }[235,236] }[237,238] )[238,239] ;[239,240] function[242,250] name[251,255] ([255,256] )[256,257] {[258,259] return[261,267] name[268,273] +/-[274,275] name[276,282] ;[282,283] }[284,285] name[287,290] name[291,296] ,[296,297] name[298,304] ;[304,305] const[306,311] name[312,315] =[316,317] ([318,319] name[319,324] )[324,325] =>[326,328] {[329,330] name[332,337] =[338,339] string[340,343|341,342]="A" ;[343,344] name[346,352] =[353,354] name[355,360] ;[360,361] name[363,370] .[370,371] name[371,374] ([374,375] name[375,379] ([379,380] )[380,381] )[381,382] ;[382,383] }[384,385] ;[385,386] name[387,390] ([390,391] num[391,392] )[392,393] ;[393,394] name[395,398] ([398,399] num[399,400] )[400,401] ;[401,402] end=403
```

## parses: tree

```
Program[0,403] sourceType="module"
  body[0]: VariableDeclaration[0,41] kind="const"
    declarations: VariableDeclarator[6,40]
      id: Identifier[6,12] name="report"
      init: CallExpression[15,40]
        callee: MemberExpression[15,31]
          object: MemberExpression[15,26]
            object: Identifier[15,22] name="console"
            property: Identifier[23,26] name="log"
          property: Identifier[27,31] name="bind"
        arguments: Identifier[32,39] name="console"
  body[1]: VariableDeclaration[42,64] kind="let"
    declarations: VariableDeclarator[46,63]
      id: Identifier[46,55] name="reentered"
      init: Literal[58,63] value=false raw="false"
  body[2]: ExpressionStatement[65,240]
    expression: CallExpression[65,239]
      callee: MemberExpression[65,86]
        object: Identifier[65,71] name="Object"
        property: Identifier[72,86] name="defineProperty"
      arguments[0]: Identifier[87,94] name="console"
      arguments[1]: Literal[96,101] value="log" raw="\"log\""
      arguments[2]: ObjectExpression[103,238]
        properties: Property[106,236] kind="init"
          key: Identifier[106,109] name="get"
          value: FunctionExpression[111,236]
            id: Identifier[120,127] name="observe"
            body: BlockStatement[130,236]
              body[0]: IfStatement[134,216]
                test: LogicalExpression[138,166] operator="&&"
                  left: UnaryExpression[138,148] prefix operator="!"
                    argument: Identifier[139,148] name="reentered"
                  right: MemberExpression[152,166]
                    object: Identifier[152,159] name="observe"
                    property: Identifier[160,166] name="caller"
                consequent: BlockStatement[168,216]
                  body[0]: ExpressionStatement[173,190]
                    expression: AssignmentExpression[173,189] operator="="
                      left: Identifier[173,182] name="reentered"
                      right: Literal[185,189] value=true raw="true"
                  body[1]: ExpressionStatement[194,212]
                    expression: CallExpression[194,211]
                      callee: MemberExpression[194,208]
                        object: Identifier[194,201] name="observe"
                        property: Identifier[202,208] name="caller"
                      arguments: Literal[209,210] value=2 raw="2"
              body[1]: ReturnStatement[219,233]
                argument: Identifier[226,232] name="report"
  body[3]: FunctionDeclaration[242,285]
    id: Identifier[251,255] name="read"
    body: BlockStatement[258,285]
      body: ReturnStatement[261,283]
        argument: BinaryExpression[268,282] operator="+"
          left: Identifier[268,273] name="first"
          right: Identifier[276,282] name="second"
  body[4]: VariableDeclaration[287,305] kind="let"
    declarations[0]: VariableDeclarator[291,296]
      id: Identifier[291,296] name="first"
    declarations[1]: VariableDeclarator[298,304]
      id: Identifier[298,304] name="second"
  body[5]: VariableDeclaration[306,386] kind="const"
    declarations: VariableDeclarator[312,385]
      id: Identifier[312,315] name="run"
      init: ArrowFunctionExpression[318,385]
        params: Identifier[319,324] name="value"
        body: BlockStatement[329,385]
          body[0]: ExpressionStatement[332,344]
            expression: AssignmentExpression[332,343] operator="="
              left: Identifier[332,337] name="first"
              right: Literal[340,343] value="A" raw="\"A\""
          body[1]: ExpressionStatement[346,361]
            expression: AssignmentExpression[346,360] operator="="
              left: Identifier[346,352] name="second"
              right: Identifier[355,360] name="value"
          body[2]: ExpressionStatement[363,383]
            expression: CallExpression[363,382]
              callee: MemberExpression[363,374]
                object: Identifier[363,370] name="console"
                property: Identifier[371,374] name="log"
              arguments: CallExpression[375,381]
                callee: Identifier[375,379] name="read"
  body[6]: ExpressionStatement[387,394]
    expression: CallExpression[387,393]
      callee: Identifier[387,390] name="run"
      arguments: Literal[391,392] value=1 raw="1"
  body[7]: ExpressionStatement[395,402]
    expression: CallExpression[395,401]
      callee: Identifier[395,398] name="run"
      arguments: Literal[399,400] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
const report = console.log.bind(console);
let reentered = false;
Object.defineProperty(
  console,
  "log",
  {
    get: function observe() {
      if (!reentered && observe.caller) {
        reentered = true;
        observe.caller(2);
      }
      return report;
    }
  }
);
function read() {
  return first + second;
}
let first, second;
const run =
  value => {
    first = "A";
    second = value;
    console.log(read());
  };
run(1);
run(2);
```

## prints {"mode":"minify"}: code

```
const report=console.log.bind(console);let reentered=false;Object.defineProperty(console,"log",{get:function observe(){if(!reentered&&observe.caller){reentered=true;observe.caller(2)}return report}});function read(){return first+second}let first,second;const run=value=>{first="A";second=value;console.log(read())};run(1);run(2);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false}: code

```
let report=console.log.bind(console),reentered=!1;Object.defineProperty(console,"log",{get:function observe(){if(!reentered&&observe.caller)reentered=!0,observe.caller(2);return report}});let first,second,run=value=>{first="A",second=value,console.log(first+second)};run(1),run(2);
```

## prints {"mode":"copy"}: code

```
const report = console.log.bind(console);
let reentered = false;
Object.defineProperty(console, "log", {
	get: function observe() {
		if (!reentered && observe.caller) {
			reentered = true;
			observe.caller(2);
		}
		return report;
	}
});

function read() {
	return first + second;
}

let first, second;
const run = (value) => {
	first = "A";
	second = value;
	console.log(read());
};
run(1);
run(2);

```
