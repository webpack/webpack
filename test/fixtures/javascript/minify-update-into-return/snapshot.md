## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,17] ,[17,18] name[19,23] ,[23,24] name[25,33] )[33,34] {[35,36] var[38,41] name[42,48] =[49,50] name[51,54] +/-[55,56] string[57,60|58,59]="/" ;[60,61] if[63,65] ([66,67] !/~[67,68] name[68,76] )[76,77] name[78,84] _=[85,87] string[88,93|89,92]="min" ;[93,94] name[96,102] _=[103,105] string[106,109|107,108]="." +/-[110,111] ([112,113] name[113,117] ||[118,120] string[121,126|122,125]="css" )[126,127] ;[127,128] return[130,136] name[137,143] ;[143,144] }[145,146] name[147,154] .[154,155] name[155,158] ([158,159] name[159,163] ([163,164] string[164,167|165,166]="a" ,[167,168] string[169,173|170,172]="js" ,[173,174] false[175,180] )[180,181] ,[181,182] name[183,187] ([187,188] string[188,191|189,190]="b" ,[191,192] string[193,195|194,194]="" ,[195,196] true[197,201] )[201,202] )[202,203] ;[203,204] end=205
```

## parses: tree

```
Program[0,205] sourceType="module"
  body[0]: FunctionDeclaration[0,146]
    id: Identifier[9,13] name="path"
    params[0]: Identifier[14,17] name="dir"
    params[1]: Identifier[19,23] name="type"
    params[2]: Identifier[25,33] name="minified"
    body: BlockStatement[35,146]
      body[0]: VariableDeclaration[38,61] kind="var"
        declarations: VariableDeclarator[42,60]
          id: Identifier[42,48] name="result"
          init: BinaryExpression[51,60] operator="+"
            left: Identifier[51,54] name="dir"
            right: Literal[57,60] value="/" raw="\"/\""
      body[1]: IfStatement[63,94]
        test: UnaryExpression[67,76] prefix operator="!"
          argument: Identifier[68,76] name="minified"
        consequent: ExpressionStatement[78,94]
          expression: AssignmentExpression[78,93] operator="+="
            left: Identifier[78,84] name="result"
            right: Literal[88,93] value="min" raw="\"min\""
      body[2]: ExpressionStatement[96,128]
        expression: AssignmentExpression[96,127] operator="+="
          left: Identifier[96,102] name="result"
          right: BinaryExpression[106,127] operator="+"
            left: Literal[106,109] value="." raw="\".\""
            right: LogicalExpression[113,126] operator="||"
              left: Identifier[113,117] name="type"
              right: Literal[121,126] value="css" raw="\"css\""
      body[3]: ReturnStatement[130,144]
        argument: Identifier[137,143] name="result"
  body[1]: ExpressionStatement[147,204]
    expression: CallExpression[147,203]
      callee: MemberExpression[147,158]
        object: Identifier[147,154] name="console"
        property: Identifier[155,158] name="log"
      arguments[0]: CallExpression[159,181]
        callee: Identifier[159,163] name="path"
        arguments[0]: Literal[164,167] value="a" raw="\"a\""
        arguments[1]: Literal[169,173] value="js" raw="\"js\""
        arguments[2]: Literal[175,180] value=false raw="false"
      arguments[1]: CallExpression[183,202]
        callee: Identifier[183,187] name="path"
        arguments[0]: Literal[188,191] value="b" raw="\"b\""
        arguments[1]: Literal[193,195] raw="\"\""
        arguments[2]: Literal[197,201] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
function path(dir, type, minified) {
  var result = dir + "/";
  if (!minified) result += "min";
  result += "." + (type || "css");
  return result;
}
console.log(path("a", "js", false), path("b", "", true));
```

## prints {"mode":"minify"}: code

```
function path(dir,type,minified){var result=dir+"/";if(!minified)result+="min";result+="."+(type||"css");return result}console.log(path("a","js",false),path("b","",true));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function path(dir,type,minified){var result=dir+"/";return minified||(result+="min"),result+="."+(type||"css")}console.log(path("a","js",!1),path("b","",!0));
```

## prints {"mode":"copy"}: code

```
function path(dir, type, minified) {
	var result = dir + "/";
	if (!minified) result += "min";
	result += "." + (type || "css");
	return result;
}
console.log(path("a", "js", false), path("b", "", true));

```
