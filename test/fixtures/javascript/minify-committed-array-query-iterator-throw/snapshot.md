## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] name[12,17] .[17,18] name[18,27] [[27,28] name[28,34] .[34,35] name[35,43] ][43,44] ;[44,45] name[46,51] .[51,52] name[52,61] [[61,62] name[62,68] .[68,69] name[69,77] ][77,78] =[79,80] function[81,89] ([90,91] )[91,92] {[93,94] return[96,102] {[103,104] name[107,111] :[111,112] function[113,121] ([122,123] )[123,124] {[125,126] name[130,137] .[137,138] name[138,141] ([141,142] string[142,148|143,147]="next" )[148,149] ;[149,150] throw[154,159] name[160,165] ([165,166] string[166,172|167,171]="stop" )[172,173] ;[173,174] }[177,178] }[180,181] ;[181,182] }[183,184] ;[184,185] try[186,189] {[190,191] var[193,196] name[197,201] =[202,203] [[204,205] num[205,206] ,[206,207] num[208,209] ][209,210] ;[210,211] name[213,220] .[220,221] name[221,224] ([224,225] [[225,226] ...[226,229] name[229,233] ,[233,234] num[235,236] ][236,237] [[237,238] num[238,239] ][239,240] )[240,241] ;[241,242] }[243,244] catch[245,250] ([251,252] name[252,257] )[257,258] {[259,260] name[262,269] .[269,270] name[270,273] ([273,274] name[274,279] .[279,280] name[280,284] )[284,285] ;[285,286] }[287,288] name[289,294] .[294,295] name[295,304] [[304,305] name[305,311] .[311,312] name[312,320] ][320,321] =[322,323] name[324,329] ;[329,330] end=331
```

## parses: tree

```
Program[0,331] sourceType="module"
  body[0]: VariableDeclaration[0,45] kind="var"
    declarations: VariableDeclarator[4,44]
      id: Identifier[4,9] name="saved"
      init: MemberExpression[12,44] computed
        object: MemberExpression[12,27]
          object: Identifier[12,17] name="Array"
          property: Identifier[18,27] name="prototype"
        property: MemberExpression[28,43]
          object: Identifier[28,34] name="Symbol"
          property: Identifier[35,43] name="iterator"
  body[1]: ExpressionStatement[46,185]
    expression: AssignmentExpression[46,184] operator="="
      left: MemberExpression[46,78] computed
        object: MemberExpression[46,61]
          object: Identifier[46,51] name="Array"
          property: Identifier[52,61] name="prototype"
        property: MemberExpression[62,77]
          object: Identifier[62,68] name="Symbol"
          property: Identifier[69,77] name="iterator"
      right: FunctionExpression[81,184]
        body: BlockStatement[93,184]
          body: ReturnStatement[96,182]
            argument: ObjectExpression[103,181]
              properties: Property[107,178] kind="init"
                key: Identifier[107,111] name="next"
                value: FunctionExpression[113,178]
                  body: BlockStatement[125,178]
                    body[0]: ExpressionStatement[130,150]
                      expression: CallExpression[130,149]
                        callee: MemberExpression[130,141]
                          object: Identifier[130,137] name="console"
                          property: Identifier[138,141] name="log"
                        arguments: Literal[142,148] value="next" raw="\"next\""
                    body[1]: ThrowStatement[154,174]
                      argument: CallExpression[160,173]
                        callee: Identifier[160,165] name="Error"
                        arguments: Literal[166,172] value="stop" raw="\"stop\""
  body[2]: TryStatement[186,288]
    block: BlockStatement[190,244]
      body[0]: VariableDeclaration[193,211] kind="var"
        declarations: VariableDeclarator[197,210]
          id: Identifier[197,201] name="list"
          init: ArrayExpression[204,210]
            elements[0]: Literal[205,206] value=4 raw="4"
            elements[1]: Literal[208,209] value=5 raw="5"
      body[1]: ExpressionStatement[213,242]
        expression: CallExpression[213,241]
          callee: MemberExpression[213,224]
            object: Identifier[213,220] name="console"
            property: Identifier[221,224] name="log"
          arguments: MemberExpression[225,240] computed
            object: ArrayExpression[225,237]
              elements[0]: SpreadElement[226,233]
                argument: Identifier[229,233] name="list"
              elements[1]: Literal[235,236] value=2 raw="2"
            property: Literal[238,239] value=1 raw="1"
    handler: CatchClause[245,288]
      param: Identifier[252,257] name="error"
      body: BlockStatement[259,288]
        body: ExpressionStatement[262,286]
          expression: CallExpression[262,285]
            callee: MemberExpression[262,273]
              object: Identifier[262,269] name="console"
              property: Identifier[270,273] name="log"
            arguments: MemberExpression[274,284]
              object: Identifier[274,279] name="error"
              property: Identifier[280,284] name="name"
  body[3]: ExpressionStatement[289,330]
    expression: AssignmentExpression[289,329] operator="="
      left: MemberExpression[289,321] computed
        object: MemberExpression[289,304]
          object: Identifier[289,294] name="Array"
          property: Identifier[295,304] name="prototype"
        property: MemberExpression[305,320]
          object: Identifier[305,311] name="Symbol"
          property: Identifier[312,320] name="iterator"
      right: Identifier[324,329] name="saved"
```

## prints {"mode":"beautify"}: code

```
var saved = Array.prototype[Symbol.iterator];
Array.prototype[Symbol.iterator] = function () {
  return {
    next: function () {
      console.log("next");
      throw Error("stop");
    },
  };
};
try {
  var list = [4, 5];
  console.log([...list, 2][1]);
} catch (error) {
  console.log(error.name);
}
Array.prototype[Symbol.iterator] = saved;
```

## prints {"mode":"minify"}: code

```
var saved=Array.prototype[Symbol.iterator];Array.prototype[Symbol.iterator]=function(){return{next:function(){console.log("next");throw Error("stop")}}};try{var list=[4,5];console.log([...list,2][1])}catch(error){console.log(error.name)}Array.prototype[Symbol.iterator]=saved;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"script","module":false}: code

```
var saved=Array.prototype[Symbol.iterator];Array.prototype[Symbol.iterator]=function(){return{next:function(){console.log("next");throw Error("stop")}}};try{console.log([...[4,5],2][1])}catch(error){console.log(error.name)}Array.prototype[Symbol.iterator]=saved;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"module","module":true}: code

```
var r=Array.prototype[Symbol.iterator];Array.prototype[Symbol.iterator]=function(){return{next:function(){console.log("next");throw Error("stop")}}};try{console.log([...[4,5],2][1])}catch(r){console.log(r.name)}Array.prototype[Symbol.iterator]=r;
```

## prints {"mode":"copy"}: code

```
var saved = Array.prototype[Symbol.iterator];
Array.prototype[Symbol.iterator] = function () {
	return {
		next: function () {
			console.log("next");
			throw Error("stop");
		}
	};
};
try {
	var list = [4, 5];
	console.log([...list, 2][1]);
} catch (error) {
	console.log(error.name);
}
Array.prototype[Symbol.iterator] = saved;

```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"script","module":false,"mangle":true}: code

```
var saved=Array.prototype[Symbol.iterator];Array.prototype[Symbol.iterator]=function(){return{next:function(){console.log("next");throw Error("stop")}}};try{console.log([...[4,5],2][1])}catch(r){console.log(r.name)}Array.prototype[Symbol.iterator]=saved;
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"script","module":true,"mangle":false}: code

```
var saved=Array.prototype[Symbol.iterator];Array.prototype[Symbol.iterator]=function(){return{next:function(){console.log("next");throw Error("stop")}}};try{console.log([...[4,5],2][1])}catch(error){console.log(error.name)}Array.prototype[Symbol.iterator]=saved;
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"script","module":true,"mangle":true}: code

```
var saved=Array.prototype[Symbol.iterator];Array.prototype[Symbol.iterator]=function(){return{next:function(){console.log("next");throw Error("stop")}}};try{console.log([...[4,5],2][1])}catch(r){console.log(r.name)}Array.prototype[Symbol.iterator]=saved;
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"module","module":false,"mangle":false}: code

```
var saved=Array.prototype[Symbol.iterator];Array.prototype[Symbol.iterator]=function(){return{next:function(){console.log("next");throw Error("stop")}}};try{console.log([...[4,5],2][1])}catch(error){console.log(error.name)}Array.prototype[Symbol.iterator]=saved;
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"module","module":false,"mangle":true}: code

```
var r=Array.prototype[Symbol.iterator];Array.prototype[Symbol.iterator]=function(){return{next:function(){console.log("next");throw Error("stop")}}};try{console.log([...[4,5],2][1])}catch(r){console.log(r.name)}Array.prototype[Symbol.iterator]=r;
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"module","module":true,"mangle":false}: code

```
var saved=Array.prototype[Symbol.iterator];Array.prototype[Symbol.iterator]=function(){return{next:function(){console.log("next");throw Error("stop")}}};try{console.log([...[4,5],2][1])}catch(error){console.log(error.name)}Array.prototype[Symbol.iterator]=saved;
```
