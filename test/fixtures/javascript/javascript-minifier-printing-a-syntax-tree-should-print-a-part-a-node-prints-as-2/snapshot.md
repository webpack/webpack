## tokenizes: tokens

```
num[0,1] ,[1,2] !/~[2,3] !/~[3,4] ([4,5] function[5,13] ([13,14] )[14,15] {[15,16] name[16,17] ([17,18] )[18,19] }[19,20] ([20,21] )[21,22] ==/!=/===/!==[22,24] name[24,25] )[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: SequenceExpression[0,26]
      expressions[0]: Literal[0,1] value=1 raw="1"
      expressions[1]: UnaryExpression[2,26] prefix operator="!"
        argument: UnaryExpression[3,26] prefix operator="!"
          argument: BinaryExpression[5,25] operator="=="
            left: CallExpression[5,22]
              callee: FunctionExpression[5,20]
                body: BlockStatement[15,20]
                  body: ExpressionStatement[16,19]
                    expression: CallExpression[16,19]
                      callee: Identifier[16,17] name="g"
            right: Identifier[24,25] name="x"
```

## prints {"mode":"beautify"}: code

```
1,
!!(
    function () {
      g();
    }() == x
  );
```

## prints {"mode":"minify"}: code

```
1,!!(function(){g()}()==x);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(function(){g()})()==x;
```

## prints {"mode":"copy"}: code

```
1,!!(function(){g()}()==x)
```

## prints {"mode":"minify","compress":{"unsafe":true},"mangle":false}: code

```
g(),x;
```
