## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] name[22,28] .[28,29] name[29,38] ,[38,39] string[40,44|41,43]="01" ,[44,45] {[46,47] name[49,61] :[61,62] true[63,67] ,[67,68] name[70,73] ([73,74] )[74,75] {[76,77] delete[80,86] this[87,91] [[91,92] num[92,93] ][93,94] ;[94,95] return[98,104] string[105,113|106,112]="getter" ;[113,114] }[116,117] }[118,119] )[119,120] ;[120,121] ([122,123] function[123,131] ([132,133] name[133,138] ,[138,139] name[140,146] )[146,147] {[148,149] name[151,158] .[158,159] name[159,162] ([162,163] [[163,164] name[164,173] [[173,174] num[174,175] ][175,176] ,[176,177] name[178,187] [[187,188] string[188,192|189,191]="01" ][192,193] ,[193,194] name[195,204] [[204,205] num[205,206] ][206,207] ][207,208] .[208,209] name[209,213] ([213,214] string[214,217|215,216]="," )[217,218] )[218,219] ;[219,220] }[221,222] )[222,223] ([223,224] string[224,227|225,226]="a" ,[227,228] string[229,232|230,231]="b" )[232,233] ;[233,234] delete[235,241] name[242,248] .[248,249] name[249,258] [[258,259] string[259,263|260,262]="01" ][263,264] ;[264,265] end=266
```

## parses: tree

```
Program[0,266] sourceType="module"
  body[0]: ExpressionStatement[0,121]
    expression: CallExpression[0,120]
      callee: MemberExpression[0,21]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,21] name="defineProperty"
      arguments[0]: MemberExpression[22,38]
        object: Identifier[22,28] name="Object"
        property: Identifier[29,38] name="prototype"
      arguments[1]: Literal[40,44] value="01" raw="\"01\""
      arguments[2]: ObjectExpression[46,119]
        properties[0]: Property[49,67] kind="init"
          key: Identifier[49,61] name="configurable"
          value: Literal[63,67] value=true raw="true"
        properties[1]: Property[70,117] method kind="init"
          key: Identifier[70,73] name="get"
          value: FunctionExpression[73,117]
            body: BlockStatement[76,117]
              body[0]: ExpressionStatement[80,95]
                expression: UnaryExpression[80,94] prefix operator="delete"
                  argument: MemberExpression[87,94] computed
                    object: ThisExpression[87,91]
                    property: Literal[92,93] value=0 raw="0"
              body[1]: ReturnStatement[98,114]
                argument: Literal[105,113] value="getter" raw="\"getter\""
  body[1]: ExpressionStatement[122,234]
    expression: CallExpression[122,233]
      callee: FunctionExpression[123,222]
        params[0]: Identifier[133,138] name="first"
        params[1]: Identifier[140,146] name="second"
        body: BlockStatement[148,222]
          body: ExpressionStatement[151,220]
            expression: CallExpression[151,219]
              callee: MemberExpression[151,162]
                object: Identifier[151,158] name="console"
                property: Identifier[159,162] name="log"
              arguments: CallExpression[163,218]
                callee: MemberExpression[163,213]
                  object: ArrayExpression[163,208]
                    elements[0]: MemberExpression[164,176] computed
                      object: Identifier[164,173] name="arguments"
                      property: Literal[174,175] value=1 raw="1"
                    elements[1]: MemberExpression[178,193] computed
                      object: Identifier[178,187] name="arguments"
                      property: Literal[188,192] value="01" raw="\"01\""
                    elements[2]: MemberExpression[195,207] computed
                      object: Identifier[195,204] name="arguments"
                      property: Literal[205,206] value=0 raw="0"
                  property: Identifier[209,213] name="join"
                arguments: Literal[214,217] value="," raw="\",\""
      arguments[0]: Literal[224,227] value="a" raw="\"a\""
      arguments[1]: Literal[229,232] value="b" raw="\"b\""
  body[2]: ExpressionStatement[235,265]
    expression: UnaryExpression[235,264] prefix operator="delete"
      argument: MemberExpression[242,264] computed
        object: MemberExpression[242,258]
          object: Identifier[242,248] name="Object"
          property: Identifier[249,258] name="prototype"
        property: Literal[259,263] value="01" raw="\"01\""
```

## prints {"mode":"beautify"}: code

```
Object.defineProperty(
  Object.prototype,
  "01",
  {
    configurable: true,
    get() {
      delete this[0];
      return "getter";
    },
  }
);
(
  function (first, second) {
    console.log([arguments[1], arguments["01"], arguments[0]].join(","));
  }
)("a", "b");
delete Object.prototype["01"];
```

## prints {"mode":"minify"}: code

```
Object.defineProperty(Object.prototype,"01",{configurable:true,get(){delete this[0];return"getter"}});(function(first,second){console.log([arguments[1],arguments["01"],arguments[0]].join(","))})("a","b");delete Object.prototype["01"];
```

## prints {"mode":"minify","compress":{"arguments":true},"mangle":false}: code

```
Object.defineProperty(Object.prototype,"01",{configurable:!0,get(){return delete this[0],"getter"}}),function(first,second){console.log([second,arguments["01"],arguments[0]].join(","))}("a","b"),delete Object.prototype["01"];
```

## prints {"mode":"copy"}: code

```
Object.defineProperty(Object.prototype, "01", {
	configurable: true,
	get() {
		delete this[0];
		return "getter";
	}
});
(function (first, second) {
	console.log([arguments[1], arguments["01"], arguments[0]].join(","));
})("a", "b");
delete Object.prototype["01"];

```
