## tokenizes: tokens

```
var[0,3] name[4,10] ;[10,11] try[12,15] {[16,17] name[19,24] .[24,25] name[25,34] [[34,35] num[35,36] ][36,37] =[38,39] string[40,51|41,50]="inherited" ;[51,52] name[54,60] =[61,62] [[63,64] name[64,71] ([71,72] )[72,73] ,[73,74] num[75,76] ,[76,77] ,[78,79] num[80,81] ,[81,82] num[83,84] ,[84,85] string[86,91|87,90]="foo" ,[91,92] string[93,98|94,97]="bar" ][98,99] .[99,100] name[100,104] ([104,105] string[105,108|106,107]="," )[108,109] ;[109,110] }[111,112] finally[113,120] {[121,122] delete[123,129] name[130,135] .[135,136] name[136,145] [[145,146] num[146,147] ][147,148] ;[148,149] }[150,151] name[152,159] .[159,160] name[160,163] ([163,164] name[164,170] )[170,171] ;[171,172] end=173
```

## parses: tree

```
Program[0,173] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,10] name="result"
  body[1]: TryStatement[12,151]
    block: BlockStatement[16,112]
      body[0]: ExpressionStatement[19,52]
        expression: AssignmentExpression[19,51] operator="="
          left: MemberExpression[19,37] computed
            object: MemberExpression[19,34]
              object: Identifier[19,24] name="Array"
              property: Identifier[25,34] name="prototype"
            property: Literal[35,36] value=2 raw="2"
          right: Literal[40,51] value="inherited" raw="\"inherited\""
      body[1]: ExpressionStatement[54,110]
        expression: AssignmentExpression[54,109] operator="="
          left: Identifier[54,60] name="result"
          right: CallExpression[63,109]
            callee: MemberExpression[63,104]
              object: ArrayExpression[63,99]
                elements[0]: CallExpression[64,73]
                  callee: Identifier[64,71] name="unknown"
                elements[1]: Literal[75,76] value=1 raw="1"
                elements[2]: null
                elements[3]: Literal[80,81] value=2 raw="2"
                elements[4]: Literal[83,84] value=3 raw="3"
                elements[5]: Literal[86,91] value="foo" raw="\"foo\""
                elements[6]: Literal[93,98] value="bar" raw="\"bar\""
              property: Identifier[100,104] name="join"
            arguments: Literal[105,108] value="," raw="\",\""
    finalizer: BlockStatement[121,151]
      body: ExpressionStatement[123,149]
        expression: UnaryExpression[123,148] prefix operator="delete"
          argument: MemberExpression[130,148] computed
            object: MemberExpression[130,145]
              object: Identifier[130,135] name="Array"
              property: Identifier[136,145] name="prototype"
            property: Literal[146,147] value=2 raw="2"
  body[2]: ExpressionStatement[152,172]
    expression: CallExpression[152,171]
      callee: MemberExpression[152,163]
        object: Identifier[152,159] name="console"
        property: Identifier[160,163] name="log"
      arguments: Identifier[164,170] name="result"
```

## prints {"mode":"beautify"}: code

```
var result;
try {
  Array.prototype[2] = "inherited";
  result = [unknown(), 1, , 2, 3, "foo", "bar"].join(",");
} finally {
  delete Array.prototype[2];
}
console.log(result);
```

## prints {"mode":"minify"}: code

```
var result;try{Array.prototype[2]="inherited";result=[unknown(),1,,2,3,"foo","bar"].join(",")}finally{delete Array.prototype[2]}console.log(result);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var result;try{Array.prototype[2]="inherited",result=[unknown(),1,,2,3,"foo","bar"].join(",")}finally{delete Array.prototype[2]}console.log(result);
```

## prints {"mode":"minify","compress":{"unsafe":true},"mangle":false}: code

```
var result;try{Array.prototype[2]="inherited",result=[unknown(),1,,2,3,"foo","bar"].join(",")}finally{delete Array.prototype[2]}console.log(result);
```

## prints {"mode":"copy"}: code

```
var result;
try {
	Array.prototype[2] = "inherited";
	result = [unknown(), 1, , 2, 3, "foo", "bar"].join(",");
} finally { delete Array.prototype[2]; }
console.log(result);

```
