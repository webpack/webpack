## tokenizes: tokens

```
num[0,1] ,[1,2] !/~[2,3] !/~[3,4] ([4,5] num[5,6] ==/!=/===/!==[6,8] function[8,16] ([16,17] )[17,18] {[18,19] name[19,20] ([20,21] )[21,22] }[22,23] ([23,24] )[24,25] )[25,26] end=26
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
            left: Literal[5,6] value=1 raw="1"
            right: CallExpression[8,25]
              callee: FunctionExpression[8,23]
                body: BlockStatement[18,23]
                  body: ExpressionStatement[19,22]
                    expression: CallExpression[19,22]
                      callee: Identifier[19,20] name="g"
```

## prints {"mode":"beautify"}: code

```
1,
!!(
    1 == function () {
      g();
    }()
  );
```

## prints {"mode":"minify"}: code

```
1,!!(1==function(){g()}());
```

## prints {"mode":"copy"}: code

```
1,!!(1==function(){g()}())
```
