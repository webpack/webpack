## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,15] function[16,24] ([24,25] )[25,26] {[27,28] return[29,35] num[36,37] ;[37,38] }[39,40] ;[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: VariableDeclaration[0,41] kind="const"
    declarations: VariableDeclarator[6,40]
      id: Identifier[6,7] name="f"
      init: FunctionExpression[10,40] async
        body: BlockStatement[27,40]
          body: ReturnStatement[29,38]
            argument: Literal[36,37] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const f =
  async function() {
    return 1;
  };
```

## prints {"mode":"minify"}: code

```
const f=async function(){return 1};
```

## prints {"mode":"copy"}: code

```
const f = async function() { return 1; };
```
