## tokenizes: tokens

```
var[0,3] name[4,12] =[13,14] name[15,21] .[21,22] name[22,31] .[31,32] name[32,38] ;[38,39] try[40,43] {[44,45] name[47,53] .[53,54] name[54,63] .[63,64] name[64,70] =[71,72] function[73,81] ([82,83] )[83,84] {[85,86] return[89,95] string[96,104|97,103]="custom" ;[104,105] }[107,108] ;[108,109] name[111,118] .[118,119] name[119,122] ([122,123] `[123,124] template[124,125] ${[125,127] num[127,128] }[128,129] template[129,129] `[129,130] .[130,131] name[131,137] ([137,138] string[138,141|139,140]="b" )[141,142] )[142,143] ;[143,144] }[145,146] finally[147,154] {[155,156] name[158,164] .[164,165] name[165,174] .[174,175] name[175,181] =[182,183] name[184,192] ;[192,193] }[194,195] end=196
```

## parses: tree

```
Program[0,196] sourceType="module"
  body[0]: VariableDeclaration[0,39] kind="var"
    declarations: VariableDeclarator[4,38]
      id: Identifier[4,12] name="original"
      init: MemberExpression[15,38]
        object: MemberExpression[15,31]
          object: Identifier[15,21] name="String"
          property: Identifier[22,31] name="prototype"
        property: Identifier[32,38] name="concat"
  body[1]: TryStatement[40,195]
    block: BlockStatement[44,146]
      body[0]: ExpressionStatement[47,109]
        expression: AssignmentExpression[47,108] operator="="
          left: MemberExpression[47,70]
            object: MemberExpression[47,63]
              object: Identifier[47,53] name="String"
              property: Identifier[54,63] name="prototype"
            property: Identifier[64,70] name="concat"
          right: FunctionExpression[73,108]
            body: BlockStatement[85,108]
              body: ReturnStatement[89,105]
                argument: Literal[96,104] value="custom" raw="\"custom\""
      body[1]: ExpressionStatement[111,144]
        expression: CallExpression[111,143]
          callee: MemberExpression[111,122]
            object: Identifier[111,118] name="console"
            property: Identifier[119,122] name="log"
          arguments: CallExpression[123,142]
            callee: MemberExpression[123,137]
              object: TemplateLiteral[123,130]
                quasis[0]: TemplateElement[124,125] value={"raw":"a","cooked":"a"}
                quasis[1]: TemplateElement[129,129] value={"raw":"","cooked":""} tail
                expressions: Literal[127,128] value=1 raw="1"
              property: Identifier[131,137] name="concat"
            arguments: Literal[138,141] value="b" raw="\"b\""
    finalizer: BlockStatement[155,195]
      body: ExpressionStatement[158,193]
        expression: AssignmentExpression[158,192] operator="="
          left: MemberExpression[158,181]
            object: MemberExpression[158,174]
              object: Identifier[158,164] name="String"
              property: Identifier[165,174] name="prototype"
            property: Identifier[175,181] name="concat"
          right: Identifier[184,192] name="original"
```

## prints {"mode":"beautify"}: code

```
var original = String.prototype.concat;
try {
  String.prototype.concat = function () {
    return "custom";
  };
  console.log(`a${1}`.concat("b"));
} finally {
  String.prototype.concat = original;
}
```

## prints {"mode":"minify"}: code

```
var original=String.prototype.concat;try{String.prototype.concat=function(){return"custom"};console.log(`a${1}`.concat("b"))}finally{String.prototype.concat=original}
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
var original=String.prototype.concat;try{String.prototype.concat=function(){return"custom"},console.log("a1".concat("b"))}finally{String.prototype.concat=original}
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true}: code

```
var o=String.prototype.concat;try{String.prototype.concat=function(){return"custom"},console.log("a1".concat("b"))}finally{String.prototype.concat=o}
```

## prints {"mode":"copy"}: code

```
var original = String.prototype.concat;
try {
	String.prototype.concat = function () {
		return "custom";
	};
	console.log(`a${1}`.concat("b"));
} finally {
	String.prototype.concat = original;
}

```
