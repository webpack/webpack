## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([10,11] )[11,12] =>[12,14] ([14,15] )[15,16] =>[16,18] comment[19,37|21,37|19,21]// ([38,39] name[39,40] ,[40,41] name[41,42] )[42,43] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: VariableDeclaration[0,43] kind="const"
    declarations: VariableDeclarator[6,43]
      id: Identifier[6,7] name="a"
      init: ArrowFunctionExpression[10,43] expression
        body: ArrowFunctionExpression[14,43] expression
          body: SequenceExpression[39,42]
            expressions[0]: Identifier[39,40] name="a"
            expressions[1]: Identifier[41,42] name="b"
```

## prints {"mode":"beautify"}: code

```
const a = () => () => (a, b);
```

## prints {"mode":"minify"}: code

```
const a=()=>()=>(a,b);
```

## prints {"mode":"copy"}: code

```
const a = ()=>()=>
// prettier-ignore
(a,b)

```
