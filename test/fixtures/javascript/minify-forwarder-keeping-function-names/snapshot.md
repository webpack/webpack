## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,29] ([29,30] name[30,35] )[35,36] {[37,38] try[41,44] {[45,46] name[50,55] .[55,56] name[56,61] ([61,62] )[62,63] ;[63,64] }[67,68] catch[69,74] ([75,76] name[76,81] )[81,82] {[83,84] }[84,85] return[88,94] name[95,100] .[100,101] name[101,105] ;[105,106] }[108,109] var[111,114] name[115,122] =[123,124] function[125,133] ([134,135] name[135,140] )[140,141] {[142,143] return[146,152] name[153,157] ([157,158] name[158,163] )[163,164] ;[164,165] }[167,168] ;[168,169] name[171,178] .[178,179] name[179,182] ([182,183] name[183,190] .[190,191] name[191,195] ,[195,196] name[197,204] ([204,205] {[205,206] name[207,211] :[211,212] num[213,214] }[215,216] )[216,217] )[217,218] ;[218,219] }[220,221] )[221,222] ([222,223] )[223,224] ;[224,225] end=226
```

## parses: tree

```
Program[0,226] sourceType="module"
  body: ExpressionStatement[0,225]
    expression: CallExpression[0,224]
      callee: FunctionExpression[1,221]
        body: BlockStatement[13,221]
          body[0]: FunctionDeclaration[16,109]
            id: Identifier[25,29] name="read"
            params: Identifier[30,35] name="value"
            body: BlockStatement[37,109]
              body[0]: TryStatement[41,85]
                block: BlockStatement[45,68]
                  body: ExpressionStatement[50,64]
                    expression: CallExpression[50,63]
                      callee: MemberExpression[50,61]
                        object: Identifier[50,55] name="value"
                        property: Identifier[56,61] name="check"
                handler: CatchClause[69,85]
                  param: Identifier[76,81] name="error"
                  body: BlockStatement[83,85]
              body[1]: ReturnStatement[88,106]
                argument: MemberExpression[95,105]
                  object: Identifier[95,100] name="value"
                  property: Identifier[101,105] name="size"
          body[1]: VariableDeclaration[111,169] kind="var"
            declarations: VariableDeclarator[115,168]
              id: Identifier[115,122] name="wrapper"
              init: FunctionExpression[125,168]
                params: Identifier[135,140] name="value"
                body: BlockStatement[142,168]
                  body: ReturnStatement[146,165]
                    argument: CallExpression[153,164]
                      callee: Identifier[153,157] name="read"
                      arguments: Identifier[158,163] name="value"
          body[2]: ExpressionStatement[171,219]
            expression: CallExpression[171,218]
              callee: MemberExpression[171,182]
                object: Identifier[171,178] name="console"
                property: Identifier[179,182] name="log"
              arguments[0]: MemberExpression[183,195]
                object: Identifier[183,190] name="wrapper"
                property: Identifier[191,195] name="name"
              arguments[1]: CallExpression[197,217]
                callee: Identifier[197,204] name="wrapper"
                arguments: ObjectExpression[205,216]
                  properties: Property[207,214] kind="init"
                    key: Identifier[207,211] name="size"
                    value: Literal[213,214] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function read(value) {
      try {
        value.check();
      } catch (error) {}
      return value.size;
    }
    var wrapper = function (value) {
      return read(value);
    };
    console.log(wrapper.name, wrapper({ size: 3 }));
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function read(value){try{value.check()}catch(error){}return value.size}var wrapper=function(value){return read(value)};console.log(wrapper.name,wrapper({size:3}))})();
```

## prints {"mode":"minify","compress":{"keep_fnames":true},"mangle":false}: code

```
!function(){var wrapper=function(value){return function read(value){try{value.check()}catch(error){}return value.size}(value)};console.log(wrapper.name,wrapper({size:3}))}();
```

## prints {"mode":"copy"}: code

```
(function () {
	function read(value) {
		try {
			value.check();
		} catch (error) {}
		return value.size;
	}
	var wrapper = function (value) {
		return read(value);
	};
	console.log(wrapper.name, wrapper({ size: 3 }));
})();

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){var wrapper=function(value){try{value.check()}catch(error){}return value.size};console.log(wrapper.name,wrapper({size:3}))}();
```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: code

```
!function(){var wrapper=function(value){try{value.check()}catch(error){}return value.size};console.log(wrapper.name,wrapper({size:3}))}();
```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: map

```
1:0 ! <- 1:0
1:1 function(){ <- 1:1
1:12 var  <- 8:1
1:16 wrapper= <- 8:5 wrapper
1:24 function( <- 2:1
1:33 value){ <- 2:15 value
1:40 try <- 3:2
1:43 { <- 3:6
1:44 value.check()} <- 4:3 value
1:58 catch( <- 5:4
1:64 error){} <- 5:11 error
1:72 return  <- 6:2
1:79 value.size}; <- 6:9 value
1:91 console.log( <- 11:1 console
1:103 wrapper.name, <- 11:13 wrapper
1:116 wrapper( <- 11:27 wrapper
1:124 { <- 11:35
1:125 size: <- 11:37
1:130 3}))}(); <- 11:43
```
