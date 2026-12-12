## tokenizes: tokens

```
comment[0,71|2,69|0,2]/* comment[73,98|75,96|73,75]/* end=99
```

## parses: tree

```
Program[0,99] sourceType="module"
```

## prints {"mode":"copy"}: code

```
/*
`flowComments` ([docs](https://flow.org/en/docs/types/comments/))
*/

/*:: type Foo = {...}; */

```
