## tokenizes: tokens

```
{[0,1] {[1,2] {[2,3] {[3,4] const[13,18] [[19,20] name[20,34] ,[34,35] name[36,50] ][50,51] =[52,53] name[64,76] ?.[76,78] name[78,96] ??[97,99] [[100,101] num[101,102] ,[102,103] num[104,105] ][105,106] ;[106,107] }[108,109] }[109,110] }[110,111] }[111,112] end=113
```

## parses: tree

```
Program[0,113] sourceType="module"
  body: BlockStatement[0,112]
    body: BlockStatement[1,111]
      body: BlockStatement[2,110]
        body: BlockStatement[3,109]
          body: VariableDeclaration[13,107] kind="const"
            declarations: VariableDeclarator[19,106]
              id: ArrayPattern[19,51]
                elements[0]: Identifier[20,34] name="lastCommittedX"
                elements[1]: Identifier[36,50] name="lastCommittedY"
              init: LogicalExpression[64,106] operator="??"
                left: ChainExpression[64,96]
                  expression: MemberExpression[64,96] optional
                    object: Identifier[64,76] name="multiElement"
                    property: Identifier[78,96] name="lastCommittedPoint"
                right: ArrayExpression[100,106]
                  elements[0]: Literal[101,102] value=0 raw="0"
                  elements[1]: Literal[104,105] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
{
  {
    {
      {
        const [lastCommittedX, lastCommittedY] =
          multiElement?.lastCommittedPoint ?? [0, 0];
      }
    }
  }
}
```

## prints {"mode":"minify"}: code

```
{{{{const[lastCommittedX,lastCommittedY]=multiElement?.lastCommittedPoint??[0,0]}}}}
```

## prints {"mode":"copy"}: code

```
{{{{
        const [lastCommittedX, lastCommittedY] =
          multiElement?.lastCommittedPoint ?? [0, 0];
}}}}

```
