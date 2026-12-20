## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] :[4,5] num[6,7] ,[7,8] ...[9,12] name[12,13] ,[13,14] name[15,16] ([16,17] )[17,18] {[19,20] }[20,21] }[22,23] )[23,24] ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: ObjectExpression[1,23]
      properties[0]: Property[3,7] kind="init"
        key: Identifier[3,4] name="a"
        value: Literal[6,7] value=1 raw="1"
      properties[1]: SpreadElement[9,13]
        argument: Identifier[12,13] name="s"
      properties[2]: Property[15,21] method kind="init"
        key: Identifier[15,16] name="m"
        value: FunctionExpression[16,21]
          body: BlockStatement[19,21]
```

## prints {"mode":"beautify"}: code

```
({ a: 1, ...s, m() {} });
```

## prints {"mode":"minify"}: code

```
({a:1,...s,m(){}});
```

## parses {"entry":"parse","options":{"ranges":false}}: estree

```
Program[0,25](body=[ExpressionStatement[0,25](expression=ObjectExpression[1,23](properties=[Property[3,7](method=false shorthand=false computed=false key=Identifier[3,4](name="a") value=Literal[6,7](value=1 raw="1") kind="init"),SpreadElement[9,13](argument=Identifier[12,13](name="s")),Property[15,21](method=true shorthand=false computed=false key=Identifier[15,16](name="m") value=FunctionExpression[16,21](id=null expression=false generator=false async=false params=[] body=BlockStatement[19,21](body=[])) kind="init")]))] sourceType="script")
```
