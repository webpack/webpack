## tokenizes: tokens

```
{[0,1] {[1,2] {[2,3] {[3,4] {[4,5] {[5,6] {[6,7] name[8,9] =[9,10] {[10,11] comment[14,30|16,28|14,16]/* comment[30,46|32,44|30,32]/* }[48,49] }[50,51] }[51,52] }[52,53] }[53,54] }[54,55] }[55,56] }[56,57] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: BlockStatement[0,57]
    body: BlockStatement[1,56]
      body: BlockStatement[2,55]
        body: BlockStatement[3,54]
          body: BlockStatement[4,53]
            body: BlockStatement[5,52]
              body: BlockStatement[6,51]
                body: ExpressionStatement[8,49]
                  expression: AssignmentExpression[8,49] operator="="
                    left: Identifier[8,9] name="o"
                    right: ObjectExpression[10,49]
```

## prints {"mode":"beautify"}: code

```
{
  {
    {
      {
        {
          {
            {
              o = {};
            }
          }
        }
      }
    }
  }
}
```

## prints {"mode":"minify"}: code

```
{{{{{{{o={}}}}}}}}
```

## prints {"mode":"copy"}: code

```
{{{{{{{
o={
  /**
   * A
   *//**
   * B
   */

}
}}}}}}}

```
