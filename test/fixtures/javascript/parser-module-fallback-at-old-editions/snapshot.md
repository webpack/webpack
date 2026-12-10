## tokenizes: tokens

```
name[0,1] ;[1,2] return[3,9] num[10,11] ;[11,12] end=13
```

## parses: tree

```
undefined
```

## parses: errors

```
error[3,9]:illegal-return
```

## parses {"entry":"parse","options":{"ecmaVersion":3,"sourceType":"auto"}}: estree

```
Program[0,13](body=[ExpressionStatement[0,2](expression=Identifier[0,1](name="x")),ReturnStatement[3,12](argument=Literal[10,11](value=1 raw="1"))] sourceType="script")
```

## parses {"entry":"parse","options":{"ecmaVersion":3,"sourceType":"auto","allowReserved":false}}: estree

```
Program[0,13](body=[ExpressionStatement[0,2](expression=Identifier[0,1](name="x")),ReturnStatement[3,12](argument=Literal[10,11](value=1 raw="1"))] sourceType="script")
```

## parses {"entry":"parse","options":{"ecmaVersion":5,"sourceType":"auto"}}: estree

```
Program[0,13](body=[ExpressionStatement[0,2](expression=Identifier[0,1](name="x")),ReturnStatement[3,12](argument=Literal[10,11](value=1 raw="1"))] sourceType="script")
```

## parses {"entry":"parse","options":{"ecmaVersion":6,"sourceType":"auto","allowReserved":true}}: estree

```
Program[0,13](body=[ExpressionStatement[0,2](expression=Identifier[0,1](name="x")),ReturnStatement[3,12](argument=Literal[10,11](value=1 raw="1"))] sourceType="script")
```

## prints {"mode":"beautify"}: code

```
throws: 'return' outside of function (2:0)
```
