## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] export[14,20] function[21,29] name[30,40] ([40,41] name[41,45] )[45,46] {[47,48] function[50,58] name[59,70] ([70,71] name[71,76] )[76,77] {[78,79] return[82,88] string[89,97|90,96]="value:" +/-[98,99] name[100,105] ;[105,106] }[108,109] return[111,117] name[118,122] .[122,123] name[123,126] ([126,127] function[127,135] ([136,137] name[137,143] )[143,144] {[145,146] var[149,152] name[153,159] =[160,161] [[162,163] ][163,164] ;[164,165] for[168,171] ([172,173] var[173,176] name[177,182] =[183,184] num[185,186] ;[186,187] name[188,193] </>/<=/>=[194,195] name[196,202] .[202,203] name[203,209] ;[209,210] name[211,216] ++/--[216,218] )[218,219] {[220,221] name[225,231] .[231,232] name[232,236] ([236,237] name[237,248] ([248,249] name[249,255] [[255,256] name[256,261] ][261,262] )[262,263] )[263,264] ;[264,265] }[268,269] return[272,278] name[279,285] .[285,286] name[286,290] ([290,291] string[291,294|292,293]="," )[294,295] ;[295,296] }[298,299] )[299,300] ;[300,301] }[302,303] name[304,311] .[311,312] name[312,315] ([315,316] name[316,326] ([326,327] [[327,328] [[328,329] num[329,330] ,[330,331] num[332,333] ][333,334] ,[334,335] [[336,337] num[337,338] ][338,339] ][339,340] )[340,341] .[341,342] name[342,346] ([346,347] string[347,350|348,349]=";" )[350,351] )[351,352] ;[352,353] end=354
```

## parses: tree

```
Program[0,354] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExportNamedDeclaration[14,303]
    declaration: FunctionDeclaration[21,303]
      id: Identifier[30,40] name="formatRows"
      params: Identifier[41,45] name="rows"
      body: BlockStatement[47,303]
        body[0]: FunctionDeclaration[50,109]
          id: Identifier[59,70] name="formatValue"
          params: Identifier[71,76] name="value"
          body: BlockStatement[78,109]
            body: ReturnStatement[82,106]
              argument: BinaryExpression[89,105] operator="+"
                left: Literal[89,97] value="value:" raw="\"value:\""
                right: Identifier[100,105] name="value"
        body[1]: ReturnStatement[111,301]
          argument: CallExpression[118,300]
            callee: MemberExpression[118,126]
              object: Identifier[118,122] name="rows"
              property: Identifier[123,126] name="map"
            arguments: FunctionExpression[127,299]
              params: Identifier[137,143] name="values"
              body: BlockStatement[145,299]
                body[0]: VariableDeclaration[149,165] kind="var"
                  declarations: VariableDeclarator[153,164]
                    id: Identifier[153,159] name="output"
                    init: ArrayExpression[162,164]
                body[1]: ForStatement[168,269]
                  init: VariableDeclaration[173,186] kind="var"
                    declarations: VariableDeclarator[177,186]
                      id: Identifier[177,182] name="index"
                      init: Literal[185,186] value=0 raw="0"
                  test: BinaryExpression[188,209] operator="<"
                    left: Identifier[188,193] name="index"
                    right: MemberExpression[196,209]
                      object: Identifier[196,202] name="values"
                      property: Identifier[203,209] name="length"
                  update: UpdateExpression[211,218] operator="++"
                    argument: Identifier[211,216] name="index"
                  body: BlockStatement[220,269]
                    body: ExpressionStatement[225,265]
                      expression: CallExpression[225,264]
                        callee: MemberExpression[225,236]
                          object: Identifier[225,231] name="output"
                          property: Identifier[232,236] name="push"
                        arguments: CallExpression[237,263]
                          callee: Identifier[237,248] name="formatValue"
                          arguments: MemberExpression[249,262] computed
                            object: Identifier[249,255] name="values"
                            property: Identifier[256,261] name="index"
                body[2]: ReturnStatement[272,296]
                  argument: CallExpression[279,295]
                    callee: MemberExpression[279,290]
                      object: Identifier[279,285] name="output"
                      property: Identifier[286,290] name="join"
                    arguments: Literal[291,294] value="," raw="\",\""
  body[2]: ExpressionStatement[304,353]
    expression: CallExpression[304,352]
      callee: MemberExpression[304,315]
        object: Identifier[304,311] name="console"
        property: Identifier[312,315] name="log"
      arguments: CallExpression[316,351]
        callee: MemberExpression[316,346]
          object: CallExpression[316,341]
            callee: Identifier[316,326] name="formatRows"
            arguments: ArrayExpression[327,340]
              elements[0]: ArrayExpression[328,334]
                elements[0]: Literal[329,330] value=1 raw="1"
                elements[1]: Literal[332,333] value=2 raw="2"
              elements[1]: ArrayExpression[336,339]
                elements: Literal[337,338] value=3 raw="3"
          property: Identifier[342,346] name="join"
        arguments: Literal[347,350] value=";" raw="\";\""
```

## prints {"mode":"beautify"}: code

```
"use strict";
export function formatRows(rows) {
  function formatValue(value) {
    return "value:" + value;
  }
  return rows.map(function (values) {
    var output = [];
    for (var index = 0; index < values.length; index++) {
      output.push(formatValue(values[index]));
    }
    return output.join(",");
  });
}
console.log(formatRows([[1, 2], [3]]).join(";"));
```

## prints {"mode":"minify"}: code

```
"use strict";export function formatRows(rows){function formatValue(value){return"value:"+value}return rows.map(function(values){var output=[];for(var index=0;index<values.length;index++){output.push(formatValue(values[index]))}return output.join(",")})}console.log(formatRows([[1,2],[3]]).join(";"));
```

## prints {"mode":"minify","sourceType":"module","compress":{"defaults":true,"toplevel":true,"inline":2},"mangle":false,"check":{"fixture":"keepsHelper"}}: code

```
export function formatRows(rows){return rows.map(function(values){for(var output=[],index=0;index<values.length;index++)output.push("value:"+values[index]);return output.join(",")})}console.log(formatRows([[1,2],[3]]).join(";"));
```

## prints {"mode":"minify","sourceType":"module","compress":{"defaults":true,"toplevel":true,"inline":2},"mangle":false,"check":{"fixture":"keepsHelper"}}: check

```
throws: A loop in another function moved its helper
```

## prints {"mode":"copy"}: code

```
"use strict";
export function formatRows(rows) {
	function formatValue(value) {
		return "value:" + value;
	}
	return rows.map(function (values) {
		var output = [];
		for (var index = 0; index < values.length; index++) {
			output.push(formatValue(values[index]));
		}
		return output.join(",");
	});
}
console.log(formatRows([[1, 2], [3]]).join(";"));

```
