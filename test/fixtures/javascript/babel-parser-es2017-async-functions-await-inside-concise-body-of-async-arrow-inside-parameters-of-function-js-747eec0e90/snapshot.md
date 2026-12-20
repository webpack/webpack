## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] name[12,13] =[14,15] name[16,21] ([22,23] )[23,24] =>[25,27] name[28,33] num[34,35] )[35,36] {[37,38] }[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,11] name="fn"
    params: AssignmentPattern[12,35]
      left: Identifier[12,13] name="x"
      right: ArrowFunctionExpression[16,35] expression async
        body: AwaitExpression[28,35]
          argument: Literal[34,35] value=1 raw="1"
    body: BlockStatement[37,39]
```

## prints {"mode":"beautify"}: code

```
function fn(x = async () => await 1) {}
```

## prints {"mode":"minify"}: code

```
function fn(x=async()=>await 1){}
```

## prints {"mode":"copy"}: code

```
function fn(x = async () => await 1) {}

```
