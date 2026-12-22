## tokenizes: tokens

```
name[0,10] .[10,11] name[11,25] =[26,27] function[28,36] ([37,38] name[38,43] )[43,44] {[45,46] return[48,54] comment[55,71|57,69|55,57]/* name[72,77] *[78,79] comment[80,94|82,92|80,82]/* num[95,96] *[97,98] ([99,100] function[100,108] ([109,110] )[110,111] {[112,113] try[116,119] {[120,121] return[122,128] comment[129,146|131,144|129,131]/* num[147,148] ;[148,149] }[150,151] finally[152,159] {[160,161] comment[162,180|164,178|162,164]/* }[181,182] }[184,185] )[185,186] ([186,187] )[187,188] ;[188,189] }[190,191] ;[191,192] end=193
```

## parses: tree

```
Program[0,193] sourceType="module"
  body: ExpressionStatement[0,192]
    expression: AssignmentExpression[0,191] operator="="
      left: MemberExpression[0,25]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,25] name="commentProduct"
      right: FunctionExpression[28,191]
        params: Identifier[38,43] name="value"
        body: BlockStatement[45,191]
          body: ReturnStatement[48,189]
            argument: BinaryExpression[72,188] operator="*"
              left: BinaryExpression[72,96] operator="*"
                left: Identifier[72,77] name="value"
                right: Literal[95,96] value=1 raw="1"
              right: CallExpression[99,188]
                callee: FunctionExpression[100,185]
                  body: BlockStatement[112,185]
                    body: TryStatement[116,182]
                      block: BlockStatement[120,151]
                        body: ReturnStatement[122,149]
                          argument: Literal[147,148] value=2 raw="2"
                      finalizer: BlockStatement[160,182]
```

## prints {"mode":"beautify"}: code

```
globalThis.commentProduct = function (value) {
  return value * 1 *
    function () {
      try {
        return 2;
      } finally {}
    }();
};
```

## prints {"mode":"minify"}: code

```
globalThis.commentProduct=function(value){return value*1*function(){try{return 2}finally{}}()};
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":false,"format":{"comments":{"fixture":"everyComment"}}}: code

```
globalThis.commentProduct=function(value){/* keep-input */return value*/* keep-one */1*function(){try{/* keep-return */return 2}finally{/* keep-finally */}}()};
```

## prints {"mode":"minify","sourceType":"module","compress":{"toplevel":true},"mangle":false,"format":{"comments":{"fixture":"everyComment"}}}: code

```
globalThis.commentProduct=function(value){/* keep-input */return value*/* keep-one */1*function(){try{/* keep-return */return 2}finally{/* keep-finally */}}()};
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true,"global_defs":{"OWNED_UNUSED":0}},"mangle":false,"format":{"comments":false}}: code

```
globalThis.commentProduct=function(value){return value*1*2};
```

## prints {"mode":"minify","sourceType":"module","compress":{"toplevel":true,"global_defs":{"OWNED_UNUSED":0}},"mangle":false,"format":{"comments":false}}: code

```
globalThis.commentProduct=function(value){return value*1*2};
```

## prints {"mode":"beautify","sourceType":"script","compress":{"toplevel":true},"mangle":false,"format":{"comments":false}}: code

```
globalThis.commentProduct = function (value) {
  return value * 1 *
    function () {
      {
return 2;
}
    }();
};
```

## prints {"mode":"beautify","sourceType":"module","compress":{"toplevel":true},"mangle":false,"format":{"comments":false}}: code

```
globalThis.commentProduct = function (value) {
  return value * 1 *
    function () {
      {
return 2;
}
    }();
};
```

## prints {"mode":"copy"}: code

```
globalThis.commentProduct = function (value) {
	return /* keep-input */ value * /* keep-one */ 1 * (function () {
		try { return /* keep-return */ 2; } finally { /* keep-finally */ }
	})();
};

```
