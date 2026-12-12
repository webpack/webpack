## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] function[10,18] ([18,19] )[19,20] {[21,22] new[25,28] .[28,29] name[29,35] ;[35,36] }[37,38] ;[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: VariableDeclaration[0,39] kind="const"
    declarations: VariableDeclarator[6,38]
      id: Identifier[6,7] name="A"
      init: FunctionExpression[10,38]
        body: BlockStatement[21,38]
          body: ExpressionStatement[25,36]
            expression: MetaProperty[25,35]
              meta: Identifier[25,28] name="new"
              property: Identifier[29,35] name="target"
```

## prints {"mode":"beautify"}: code

```
const A =
  function() {
    new.target;
  };
```

## prints {"mode":"minify"}: code

```
const A=function(){new.target};
```

## prints {"mode":"copy"}: code

```
const A = function() {
  new.target;
};

```
