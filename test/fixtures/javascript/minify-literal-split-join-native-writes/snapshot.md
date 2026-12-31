## tokenizes: tokens

```
name[0,6] .[6,7] name[7,16] .[16,17] name[17,22] =[23,24] function[25,33] ([34,35] )[35,36] {[37,38] name[40,47] .[47,48] name[48,51] ([51,52] string[52,66|53,65]="custom split" )[66,67] ;[67,68] return[70,76] [[77,78] string[78,87|79,86]="patched" ][87,88] ;[88,89] }[90,91] ;[91,92] name[93,100] .[100,101] name[101,104] ([104,105] string[105,110|106,109]="a_b" .[110,111] name[111,116] ([116,117] string[117,120|118,119]="_" )[120,121] .[121,122] name[122,126] ([126,127] string[127,130|128,129]="-" )[130,131] )[131,132] ;[132,133] name[134,140] .[140,141] name[141,155] ([155,156] name[156,161] .[161,162] name[162,171] ,[171,172] string[173,179|174,178]="join" ,[179,180] {[181,182] name[184,187] ([187,188] )[188,189] {[190,191] name[194,201] .[201,202] name[202,205] ([205,206] string[206,216|207,215]="get join" )[216,217] ;[217,218] return[221,227] function[228,236] ([237,238] )[238,239] {[240,241] return[245,251] string[252,266|253,265]="patched join" ;[266,267] }[270,271] ;[271,272] }[274,275] ,[275,276] name[278,290] :[290,291] true[292,296] }[297,298] )[298,299] ;[299,300] name[301,308] .[308,309] name[309,312] ([312,313] string[313,318|314,317]="a_b" .[318,319] name[319,324] ([324,325] string[325,328|326,327]="_" )[328,329] .[329,330] name[330,334] ([334,335] string[335,338|336,337]="-" )[338,339] )[339,340] ;[340,341] end=342
```

## parses: tree

```
Program[0,342] sourceType="module"
  body[0]: ExpressionStatement[0,92]
    expression: AssignmentExpression[0,91] operator="="
      left: MemberExpression[0,22]
        object: MemberExpression[0,16]
          object: Identifier[0,6] name="String"
          property: Identifier[7,16] name="prototype"
        property: Identifier[17,22] name="split"
      right: FunctionExpression[25,91]
        body: BlockStatement[37,91]
          body[0]: ExpressionStatement[40,68]
            expression: CallExpression[40,67]
              callee: MemberExpression[40,51]
                object: Identifier[40,47] name="console"
                property: Identifier[48,51] name="log"
              arguments: Literal[52,66] value="custom split" raw="\"custom split\""
          body[1]: ReturnStatement[70,89]
            argument: ArrayExpression[77,88]
              elements: Literal[78,87] value="patched" raw="\"patched\""
  body[1]: ExpressionStatement[93,133]
    expression: CallExpression[93,132]
      callee: MemberExpression[93,104]
        object: Identifier[93,100] name="console"
        property: Identifier[101,104] name="log"
      arguments: CallExpression[105,131]
        callee: MemberExpression[105,126]
          object: CallExpression[105,121]
            callee: MemberExpression[105,116]
              object: Literal[105,110] value="a_b" raw="\"a_b\""
              property: Identifier[111,116] name="split"
            arguments: Literal[117,120] value="_" raw="\"_\""
          property: Identifier[122,126] name="join"
        arguments: Literal[127,130] value="-" raw="\"-\""
  body[2]: ExpressionStatement[134,300]
    expression: CallExpression[134,299]
      callee: MemberExpression[134,155]
        object: Identifier[134,140] name="Object"
        property: Identifier[141,155] name="defineProperty"
      arguments[0]: MemberExpression[156,171]
        object: Identifier[156,161] name="Array"
        property: Identifier[162,171] name="prototype"
      arguments[1]: Literal[173,179] value="join" raw="\"join\""
      arguments[2]: ObjectExpression[181,298]
        properties[0]: Property[184,275] method kind="init"
          key: Identifier[184,187] name="get"
          value: FunctionExpression[187,275]
            body: BlockStatement[190,275]
              body[0]: ExpressionStatement[194,218]
                expression: CallExpression[194,217]
                  callee: MemberExpression[194,205]
                    object: Identifier[194,201] name="console"
                    property: Identifier[202,205] name="log"
                  arguments: Literal[206,216] value="get join" raw="\"get join\""
              body[1]: ReturnStatement[221,272]
                argument: FunctionExpression[228,271]
                  body: BlockStatement[240,271]
                    body: ReturnStatement[245,267]
                      argument: Literal[252,266] value="patched join" raw="\"patched join\""
        properties[1]: Property[278,296] kind="init"
          key: Identifier[278,290] name="configurable"
          value: Literal[292,296] value=true raw="true"
  body[3]: ExpressionStatement[301,341]
    expression: CallExpression[301,340]
      callee: MemberExpression[301,312]
        object: Identifier[301,308] name="console"
        property: Identifier[309,312] name="log"
      arguments: CallExpression[313,339]
        callee: MemberExpression[313,334]
          object: CallExpression[313,329]
            callee: MemberExpression[313,324]
              object: Literal[313,318] value="a_b" raw="\"a_b\""
              property: Identifier[319,324] name="split"
            arguments: Literal[325,328] value="_" raw="\"_\""
          property: Identifier[330,334] name="join"
        arguments: Literal[335,338] value="-" raw="\"-\""
```

## prints {"mode":"beautify"}: code

```
String.prototype.split = function () {
  console.log("custom split");
  return ["patched"];
};
console.log("a_b".split("_").join("-"));
Object.defineProperty(
  Array.prototype,
  "join",
  {
    get() {
      console.log("get join");
      return function () {
        return "patched join";
      };
    },
    configurable: true,
  }
);
console.log("a_b".split("_").join("-"));
```

## prints {"mode":"minify"}: code

```
String.prototype.split=function(){console.log("custom split");return["patched"]};console.log("a_b".split("_").join("-"));Object.defineProperty(Array.prototype,"join",{get(){console.log("get join");return function(){return"patched join"}},configurable:true});console.log("a_b".split("_").join("-"));
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_getters":false},"mangle":true}: code

```
String.prototype.split=function(){return console.log("custom split"),["patched"]},console.log("a_b".split("_").join("-")),Object.defineProperty(Array.prototype,"join",{get(){return console.log("get join"),function(){return"patched join"}},configurable:!0}),console.log("a_b".split("_").join("-"));
```

## prints {"mode":"minify","compress":{"toplevel":true,"pristineGlobals":false},"mangle":true}: code

```
String.prototype.split=function(){return console.log("custom split"),["patched"]},console.log("a_b".split("_").join("-")),Object.defineProperty(Array.prototype,"join",{get(){return console.log("get join"),function(){return"patched join"}},configurable:!0}),console.log("a_b".split("_").join("-"));
```

## prints {"mode":"copy"}: code

```
String.prototype.split = function () {
	console.log("custom split");
	return ["patched"];
};
console.log("a_b".split("_").join("-"));
Object.defineProperty(Array.prototype, "join", {
	get() {
		console.log("get join");
		return function () {
			return "patched join";
		};
	},
	configurable: true
});
console.log("a_b".split("_").join("-"));

```
