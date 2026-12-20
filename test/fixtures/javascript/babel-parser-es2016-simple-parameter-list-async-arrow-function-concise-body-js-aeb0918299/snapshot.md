## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] name[8,13] ([14,15] name[15,22] =[23,24] {[25,26] }[26,27] )[27,28] =>[29,31] name[32,39] ;[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: VariableDeclaration[0,40] kind="var"
    declarations: VariableDeclarator[4,39]
      id: Identifier[4,5] name="a"
      init: ArrowFunctionExpression[8,39] expression async
        params: AssignmentPattern[15,27]
          left: Identifier[15,22] name="options"
          right: ObjectExpression[25,27]
        body: Identifier[32,39] name="options"
```

## prints {"mode":"beautify"}: code

```
var a = async (options = {}) => options;
```

## prints {"mode":"minify"}: code

```
var a=async(options={})=>options;
```

## prints {"mode":"copy"}: code

```
var a = async (options = {}) => options;

```
