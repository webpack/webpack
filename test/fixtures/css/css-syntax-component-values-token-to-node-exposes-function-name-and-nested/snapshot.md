## tokenizes: tokens

```
function[0,5|0,4] number[5,6]integer whitespace[6,7] delim[7,8] whitespace[8,9] number[9,10]integer right-parenthesis[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
```

## parses: errors

```
error[11,11]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Function[0,11] name="calc" name[0,4]
  value[0]: Number[5,6] value=1 integer value[5,6]
  value[1]: Whitespace[6,7] value=" "
  value[2]: Delim[7,8] value="+"
  value[3]: Whitespace[8,9] value=" "
  value[4]: Number[9,10] value=2 integer value[9,10]
```

## prints {"mode":"copy"}: code

```
calc(1 + 2)
```
