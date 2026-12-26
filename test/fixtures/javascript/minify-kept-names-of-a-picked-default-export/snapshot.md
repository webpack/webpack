## tokenizes: tokens

```
comment[0,80|2,80|0,2]// export[81,87] default[88,95] ([96,97] num[97,98] ,[98,99] function[100,108] ([109,110] )[110,111] {[112,113] return[115,121] num[122,123] ;[123,124] }[125,126] )[126,127] ;[127,128] end=129
```

## parses: tree

```
Program[0,129] sourceType="module"
  body: ExportDefaultDeclaration[81,128]
    declaration: SequenceExpression[97,126]
      expressions[0]: Literal[97,98] value=0 raw="0"
      expressions[1]: FunctionExpression[100,126]
        body: BlockStatement[112,126]
          body: ReturnStatement[115,124]
            argument: Literal[122,123] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export default (
  0,
  function () {
    return 1;
  }
);
```

## prints {"mode":"minify"}: code

```
export default(0,function(){return 1});
```

## prints {"mode":"minify","compress":{},"mangle":{},"keep_fnames":true}: code

```
export default(0,function(){return 1});
```

## prints {"mode":"minify","compress":{},"mangle":{},"keep_fnames":false}: code

```
export default(function(){return 1});
```

## prints {"mode":"copy"}: code

```
// Picked by a sequence, the function takes no name; written bare, it takes one.
export default (0, function () {
	return 1;
});

```
