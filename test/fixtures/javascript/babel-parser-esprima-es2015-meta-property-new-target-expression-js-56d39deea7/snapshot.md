## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] function[8,16] ([16,17] )[17,18] {[19,20] new[21,24] .[24,25] name[25,31] ;[31,32] }[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: VariableDeclaration[0,34] kind="var"
    declarations: VariableDeclarator[4,34]
      id: Identifier[4,5] name="f"
      init: FunctionExpression[8,34]
        body: BlockStatement[19,34]
          body: ExpressionStatement[21,32]
            expression: MetaProperty[21,31]
              meta: Identifier[21,24] name="new"
              property: Identifier[25,31] name="target"
```

## prints {"mode":"beautify"}: code

```
var f =
  function() {
    new.target;
  };
```

## prints {"mode":"minify"}: code

```
var f=function(){new.target};
```

## prints {"mode":"copy"}: code

```
var f = function() { new.target; }

```
